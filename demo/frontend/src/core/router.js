import { getRole, getDefaultRouteForRole, ROLES } from './authStore.js';

/**
 * Compile a route pattern like "/jobs/:id" into a RegExp and param names.
 * @param {string} pattern
 */
function compilePattern(pattern) {
  const paramNames = [];
  const escaped = pattern
    .replace(/\/+$/, '')
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/:([a-zA-Z0-9_]+)/g, (_, name) => {
      paramNames.push(name);
      return '([^/]+)';
    });
  const regex = new RegExp(`^${escaped || '/'}$`);
  return { regex, paramNames };
}

function normalizeHashPath(hash) {
  const raw = (hash || '#/').replace(/^#/, '');
  const [pathname = '/', search = ''] = raw.split('?');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const trimmed = cleanPath.length > 1 ? cleanPath.replace(/\/+$/, '') : cleanPath;
  return { path: trimmed, query: new URLSearchParams(search) };
}

/**
 * Lightweight hash-based SPA router with Role-based Route Guard.
 */
export function createRouter({ routes = [], onNotFound, onForbidden } = {}) {
  const compiledRoutes = routes.map((route) => ({
    ...route,
    ...compilePattern(route.path),
  }));

  let activeCleanup = null;
  let currentPath = '/';

  function matchRoute(path) {
    for (const route of compiledRoutes) {
      const match = route.regex.exec(path);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, idx) => {
          params[name] = decodeURIComponent(match[idx + 1]);
        });
        return { route, params };
      }
    }
    return null;
  }

  function navigate(path, { replace = false } = {}) {
    const cleaned = String(path || '/').replace(/^#/, '');
    const targetHash = `#${cleaned.startsWith('/') ? cleaned : `/${cleaned}`}`;
    if (window.location.hash === targetHash) {
      resolve();
      return;
    }
    if (replace) {
      window.location.replace(targetHash);
    } else {
      window.location.hash = targetHash;
    }
  }

  function resolve() {
    if (typeof activeCleanup === 'function') {
      try {
        activeCleanup();
      } catch {
        // Ignore cleanup errors
      }
      activeCleanup = null;
    }

    const { path, query } = normalizeHashPath(window.location.hash);
    currentPath = path;

    const matched = matchRoute(path);
    if (!matched) {
      if (onNotFound) {
        activeCleanup = onNotFound({ path, query, navigate }) || null;
      } else {
        navigate('/', { replace: true });
      }
      return;
    }

    const { route, params } = matched;
    const role = getRole();
    const allowedRoles = route.roles || [
      ROLES.GUEST,
      ROLES.SEEKER,
      ROLES.EMPLOYER,
      ROLES.ADMIN,
    ];

    if (!allowedRoles.includes(role)) {
      if (onForbidden) {
        onForbidden({ route, role, path, navigate });
      }
      const fallback = getDefaultRouteForRole(role);
      if (fallback !== path) {
        navigate(fallback, { replace: true });
      }
      return;
    }

    const cleanup = route.render({
      path,
      params,
      query,
      role,
      route,
      navigate,
    });
    if (typeof cleanup === 'function') {
      activeCleanup = cleanup;
    }
  }

  function start() {
    window.addEventListener('hashchange', resolve);
    if (!window.location.hash) {
      window.location.replace('#/');
    }
    resolve();
  }

  function stop() {
    window.removeEventListener('hashchange', resolve);
  }

  return {
    start,
    stop,
    navigate,
    resolve,
    getCurrentPath: () => currentPath,
  };
}
