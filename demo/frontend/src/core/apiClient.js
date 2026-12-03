const API_BASE = '/api/v1';

export class ApiError extends Error {
  /**
   * @param {number} status
   * @param {string} message
   * @param {Record<string, string> | null} [errors=null]
   * @param {unknown} [payload=null]
   */
  constructor(status, message, errors = null, payload = null) {
    super(message || 'Đã xảy ra lỗi không xác định.');
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
    this.payload = payload;
  }
}

let tokenGetter = () => null;
let tokenSetter = () => {};
let unauthorizedHandler = () => {};
let refreshPromise = null;

/**
 * Wire authStore callbacks into apiClient to avoid circular dependencies.
 * @param {{ getToken: () => string | null, setToken: (token: string | null, user?: object | null) => void, onUnauthorized: () => void }} hooks
 */
export function configureApiAuth({ getToken, setToken, onUnauthorized }) {
  tokenGetter = getToken;
  tokenSetter = setToken;
  unauthorizedHandler = onUnauthorized;
}

/**
 * Perform single-flight refresh token request via HttpOnly cookie.
 * @returns {Promise<string | null>}
 */
export async function refreshAccessToken() {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const response = await fetch(`${API_BASE}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        return null;
      }

      const json = await safeParseJson(response);
      const data = json?.data || null;
      const newToken = data?.accessToken || null;
      if (newToken) {
        tokenSetter(newToken, data?.user || null);
      }
      return newToken;
    } catch {
      return null;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

async function safeParseJson(response) {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) return null;
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function buildUrl(path, params) {
  const normalized = path.startsWith('http')
    ? path
    : `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`;

  if (!params || typeof params !== 'object') return normalized;

  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, String(value));
    }
  });
  const qs = query.toString();
  return qs ? `${normalized}${normalized.includes('?') ? '&' : '?'}${qs}` : normalized;
}

/**
 * Core HTTP request wrapper with Bearer token injection, automatic 401 refresh retry,
 * and normalized ApiError handling.
 *
 * @param {string} path
 * @param {{ method?: string, body?: unknown, params?: Record<string, unknown>, headers?: Record<string, string>, skipAuth?: boolean, _retried?: boolean }} [options]
 * @returns {Promise<{ data: any, meta: any, message: string }>}
 */
export async function request(path, options = {}) {
  const {
    method = 'GET',
    body,
    params,
    headers = {},
    skipAuth = false,
    _retried = false,
  } = options;

  const url = buildUrl(path, params);
  const reqHeaders = {
    Accept: 'application/json',
    ...headers,
  };

  if (!skipAuth) {
    const token = tokenGetter();
    if (token) {
      reqHeaders.Authorization = `Bearer ${token}`;
    }
  }

  let fetchBody;
  if (body !== undefined && body !== null) {
    if (body instanceof FormData) {
      fetchBody = body;
    } else {
      reqHeaders['Content-Type'] = 'application/json';
      fetchBody = JSON.stringify(body);
    }
  }

  let response;
  try {
    response = await fetch(url, {
      method,
      headers: reqHeaders,
      body: fetchBody,
      credentials: 'include',
    });
  } catch {
    throw new ApiError(0, 'Không thể kết nối tới máy chủ. Vui lòng kiểm tra mạng và thử lại.');
  }

  // Handle 401 by attempting a single token refresh and retrying the original call
  if (
    response.status === 401 &&
    !_retried &&
    !skipAuth &&
    !path.includes('/auth/login') &&
    !path.includes('/auth/refresh')
  ) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return request(path, { ...options, _retried: true });
    }
    unauthorizedHandler();
  }

  const json = await safeParseJson(response);

  if (!response.ok) {
    const message =
      json?.message ||
      (response.status === 401
        ? 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.'
        : response.status === 403
          ? 'Bạn không có quyền thực hiện thao tác này.'
          : response.status === 404
            ? 'Không tìm thấy tài nguyên yêu cầu.'
            : response.status === 423
              ? 'Tài khoản tạm thời bị khóa do nhập sai mật khẩu quá nhiều lần.'
              : 'Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.');
    throw new ApiError(response.status, message, json?.errors || null, json);
  }

  return {
    data: json && 'data' in json ? json.data : json,
    meta: json?.meta || null,
    message: json?.message || '',
  };
}

export const apiClient = {
  get: (path, params, options = {}) => request(path, { ...options, method: 'GET', params }),
  post: (path, body, options = {}) => request(path, { ...options, method: 'POST', body }),
  put: (path, body, options = {}) => request(path, { ...options, method: 'PUT', body }),
  patch: (path, body, options = {}) => request(path, { ...options, method: 'PATCH', body }),
  delete: (path, options = {}) => request(path, { ...options, method: 'DELETE' }),
};
