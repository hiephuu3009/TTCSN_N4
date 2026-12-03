import { configureApiAuth, refreshAccessToken } from './apiClient.js';

export const ROLES = Object.freeze({
  GUEST: 'GUEST',
  SEEKER: 'SEEKER',
  EMPLOYER: 'EMPLOYER',
  ADMIN: 'ADMIN',
});

const state = {
  user: null,
  accessToken: null,
  initialized: false,
};

const listeners = new Set();

function notify() {
  const snapshot = getAuthState();
  listeners.forEach((fn) => {
    try {
      fn(snapshot);
    } catch {
      // Prevent one listener from breaking others
    }
  });
}

export function getAuthState() {
  return {
    user: state.user,
    accessToken: state.accessToken,
    role: state.user?.role || ROLES.GUEST,
    isAuthenticated: Boolean(state.user && state.accessToken),
    initialized: state.initialized,
  };
}

export function getRole() {
  return state.user?.role || ROLES.GUEST;
}

export function setSession(accessToken, user = state.user) {
  state.accessToken = accessToken || null;
  state.user = user || null;
  state.initialized = true;
  notify();
}

export function updateUser(patch) {
  if (!state.user) return;
  state.user = { ...state.user, ...patch };
  notify();
}

export function clearSession() {
  state.accessToken = null;
  state.user = null;
  state.initialized = true;
  notify();
}

export function subscribeAuth(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Attempt to restore session silently from HttpOnly Refresh Token cookie.
 * Safe when backend is offline during Phase 1 standalone frontend verification.
 */
export async function bootstrapAuth() {
  if (state.initialized) return getAuthState();
  await refreshAccessToken();
  state.initialized = true;
  notify();
  return getAuthState();
}

/**
 * Default landing path for each role.
 * @param {string} role
 */
export function getDefaultRouteForRole(role) {
  switch (role) {
    case ROLES.ADMIN:
      return '/admin/stats';
    case ROLES.EMPLOYER:
      return '/employer/jobs';
    case ROLES.SEEKER:
      return '/';
    default:
      return '/';
  }
}

configureApiAuth({
  getToken: () => state.accessToken,
  setToken: (token, user) => setSession(token, user || state.user),
  onUnauthorized: () => clearSession(),
});
