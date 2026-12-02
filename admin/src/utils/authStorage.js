const TOKEN_KEY = "ownerToken";
const REMEMBERED_EMAIL_KEY = "ownerRememberedEmail";
const REMEMBER_PREF_KEY = "ownerRememberMe";

function getToken() {
  return (
    localStorage.getItem(TOKEN_KEY) ||
    sessionStorage.getItem(TOKEN_KEY) ||
    ""
  );
}

function setToken(token, remember = true) {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);

  if (!token) return;

  if (remember) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    sessionStorage.setItem(TOKEN_KEY, token);
  }

  localStorage.setItem(REMEMBER_PREF_KEY, String(Boolean(remember)));
}

function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
}

function getRememberPreference() {
  const saved = localStorage.getItem(REMEMBER_PREF_KEY);
  return saved === null ? true : saved === "true";
}

function getRememberedEmail() {
  return localStorage.getItem(REMEMBERED_EMAIL_KEY) || "";
}

function setRememberedEmail(email, remember) {
  if (remember && email) {
    localStorage.setItem(REMEMBERED_EMAIL_KEY, email.trim());
  } else {
    localStorage.removeItem(REMEMBERED_EMAIL_KEY);
  }
}

export {
  getToken,
  setToken,
  clearToken,
  getRememberPreference,
  getRememberedEmail,
  setRememberedEmail,
};
