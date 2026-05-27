export function decodeJwt(token) {
  if (!token) return null;

  try {
    const [, payload] = token.split(".");
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(normalized));
  } catch {
    return null;
  }
}

export function getStoredSession() {
  const token = localStorage.getItem("student_app_token");
  const profile = localStorage.getItem("student_app_profile");

  return {
    token,
    profile: profile ? JSON.parse(profile) : null,
  };
}

export function saveSession(token, profile) {
  localStorage.setItem("student_app_token", token);
  localStorage.setItem("student_app_profile", JSON.stringify(profile));
}

export function clearSession() {
  localStorage.removeItem("student_app_token");
  localStorage.removeItem("student_app_profile");
}

export function formatExpiry(token) {
  const decoded = decodeJwt(token);
  if (!decoded?.exp) return "Unknown";

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(decoded.exp * 1000));
}
