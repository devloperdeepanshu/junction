const SOUND_PREF_KEY = "ownerOrderSoundEnabled";

let sharedAudioContext = null;
let speechTimer = null;
let cancelDelayTimer = null;
let activeUtterance = null;
let speechPrimed = false;
let cachedVoices = [];

function loadVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return [];
  }

  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.addEventListener?.("voiceschanged", loadVoices);
}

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
    if (cancelDelayTimer) {
      clearTimeout(cancelDelayTimer);
      cancelDelayTimer = null;
    }
    activeUtterance = null;
    window.speechSynthesis.cancel();
  }
}

function primeSpeechSynthesis() {
  if (speechPrimed) return;
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

  try {
    const synth = window.speechSynthesis;
    loadVoices();

    if (synth.paused) {
      synth.resume();
    }

    if (!synth.speaking && !synth.pending) {
      const primer = new SpeechSynthesisUtterance("");
      primer.volume = 0;
      synth.speak(primer);
    }

    speechPrimed = true;
  } catch {
    // Ignore priming failures on restricted browsers.
  }
}

async function unlockAudio() {
  primeSpeechSynthesis();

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

  // Second brighter "ting" (A6 + overtone)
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

function pickPreferredVoice() {
  const voices = loadVoices();
  if (!voices.length) return null;

  return (
    voices.find((v) => v.localService && v.lang?.toLowerCase() === "en-in") ||
    voices.find((v) => v.localService && v.lang?.toLowerCase().startsWith("en")) ||
    voices.find((v) => v.lang?.toLowerCase() === "en-in") ||
    voices.find((v) => v.lang?.toLowerCase().startsWith("en")) ||
    voices[0]
  );
}

function speakUtterance(synth, message, useCustomVoice = true) {
  const utterance = new SpeechSynthesisUtterance(message);

  if (useCustomVoice) {
    const voice = pickPreferredVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = "en-IN";
    }
  } else {
    utterance.lang = "en-US";
  }

  utterance.rate = 0.95;
  utterance.pitch = 1.0;
  utterance.volume = 1.0;

  // Keep strong reference so Chrome/Safari GC does not drop speech early.
  activeUtterance = utterance;

  utterance.onend = () => {
    if (activeUtterance === utterance) {
      activeUtterance = null;
    }
  };

  utterance.onerror = () => {
    if (activeUtterance === utterance) {
      activeUtterance = null;
    }
    if (useCustomVoice) {
      speakUtterance(synth, message, false);
    }
  };

  if (synth.paused) {
    synth.resume();
  }

  synth.speak(utterance);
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

    if (cancelDelayTimer) {
      clearTimeout(cancelDelayTimer);
      cancelDelayTimer = null;
    }

    if (synth.speaking || synth.pending) {
      // Delay speak slightly after cancel to avoid Chrome dropping the new utterance.
      synth.cancel();
      cancelDelayTimer = setTimeout(() => {
        cancelDelayTimer = null;
        speakUtterance(synth, message, true);
      }, 90);
    } else {
      speakUtterance(synth, message, true);
    }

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
  buildOrderAnnouncementText,
};
