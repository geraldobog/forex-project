const KEY = "forex_session_v1";

export function login(username, password) {
  if (username === "admin" && password === "12345") {
    const session = { username, isAdmin: true };
    localStorage.setItem(KEY, JSON.stringify(session));
    return session;
  }

  if (username && username.trim().length > 0) {
    const session = { username: username.trim(), isAdmin: false };
    localStorage.setItem(KEY, JSON.stringify(session));
    return session;
  }

  return null;
}

export function logout() {
  localStorage.removeItem(KEY);
}

export function getSession() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
