const SOUND_PREF_KEY = "ownerOrderSoundEnabled";

let sharedAudioContext = null;
let speechTimer = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx();
  }

  return sharedAudioContext;
}

function getSoundEnabled() {
  if (typeof window === "undefined") return true;
  const saved = localStorage.getItem(SOUND_PREF_KEY);
  return saved === null ? true : saved === "true";
}

function setSoundEnabled(enabled) {
  if (typeof window === "undefined") return;
  localStorage.setItem(SOUND_PREF_KEY, String(Boolean(enabled)));

  if (!enabled && typeof window !== "undefined" && "speechSynthesis" in window) {
    if (speechTimer) {
      clearTimeout(speechTimer);
      speechTimer = null;
    }
    window.speechSynthesis.cancel();
  }
}

async function unlockAudio() {
  const ctx = getAudioContext();
  if (!ctx) return false;

  if (ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch {
      return false;
    }
  }

  return ctx.state === "running";
}

function isAudioRunning() {
  const ctx = getAudioContext();
  return Boolean(ctx && ctx.state === "running");
}

function ringBellPartial(ctx, startTime, frequency, peakGain, duration) {
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startTime);

  gainNode.gain.setValueAtTime(0.0001, startTime);
  gainNode.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.008);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.02);
}

async function playNewOrderSound({ force = false } = {}) {
  if (!force && !getSoundEnabled()) {
    return false;
  }

  const unlocked = await unlockAudio();
  const ctx = getAudioContext();

  if (!ctx || !unlocked) {
    return false;
  }

  const now = ctx.currentTime;

  // First crisp "ting" (E6 + metallic overtone)
  ringBellPartial(ctx, now, 1318.5, 0.32, 0.75);
  ringBellPartial(ctx, now, 2637.0, 0.14, 0.55);
  ringBellPartial(ctx, now, 3951.0, 0.06, 0.35);

  // Second brighter "ting" (A6 + overtone) for unmistakable kitchen alert
  ringBellPartial(ctx, now + 0.16, 1760.0, 0.36, 0.95);
  ringBellPartial(ctx, now + 0.16, 3520.0, 0.15, 0.65);

  return true;
}

function buildOrderAnnouncementText({ orderType, tableNumber } = {}) {
  const cleanTable = String(tableNumber || "").trim();

  if (orderType === "dine-in") {
    if (cleanTable) {
      return `New order received. Table number ${cleanTable}.`;
    }
    return "New dine in order received.";
  }

  if (orderType === "delivery") {
    return "New delivery order received.";
  }

  return "New order received.";
}

function pickPreferredVoice(synth) {
  const voices = synth.getVoices ? synth.getVoices() : [];
  if (!voices.length) return null;

  return (
    voices.find((v) => v.lang?.toLowerCase() === "en-in") ||
    voices.find((v) => v.lang?.toLowerCase().startsWith("en")) ||
    voices[0]
  );
}

function speakOrderAnnouncement(order = {}, { force = false } = {}) {
  if (!force && !getSoundEnabled()) {
    return false;
  }

  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return false;
  }

  try {
    const synth = window.speechSynthesis;
    const message = buildOrderAnnouncementText(order);
    const utterance = new SpeechSynthesisUtterance(message);

    const voice = pickPreferredVoice(synth);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = "en-IN";
    }

    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    synth.cancel();
    synth.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

async function playNewOrderAlert(order = {}, { force = false } = {}) {
  const played = await playNewOrderSound({ force });

  if (!played) {
    return false;
  }

  if (speechTimer) {
    clearTimeout(speechTimer);
  }

  speechTimer = setTimeout(() => {
    speechTimer = null;
    speakOrderAnnouncement(order, { force });
  }, 550);

  return true;
}

export {
  getSoundEnabled,
  setSoundEnabled,
  unlockAudio,
  isAudioRunning,
  playNewOrderSound,
  speakOrderAnnouncement,
  playNewOrderAlert,
};
