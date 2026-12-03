import Config, {isKeyMissing} from '../config/Config';
import Strings from '../util/Strings';

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const DEFAULT_TIMEOUT_MS = 30000;
const UPLOAD_TIMEOUT_MS = 60000;

function normalizeBase(url) {
  if (!url) {
    return '';
  }
  return url.endsWith('/') ? url : url + '/';
}

async function readBody(response) {
  const text = await response.text();
  if (!text) {
    return null;
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    return text;
  }
}

async function request(url, options = {}) {
  const method = options.method || 'GET';
  const timeout = options.timeout || DEFAULT_TIMEOUT_MS;
  const authenticated = options.auth !== false;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  const headers = {...(options.headers || {})};
  if (authenticated && !isKeyMissing(Config.RESTDB_KEY)) {
    headers['x-apikey'] = Config.RESTDB_KEY;
  }

  let body = options.body;
  if (body !== undefined && body !== null && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, {
      method,
      headers,
      body,
      signal: controller.signal,
    });
    const data = await readBody(response);
    if (!response.ok) {
      const serverMessage =
        data && typeof data === 'object' ? data.message || data.error : null;
      throw new ApiError(serverMessage || 'HTTP ' + response.status, response.status);
    }
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(Strings.networkError, 0);
  } finally {
    clearTimeout(timer);
  }
}

const ApiClient = {
  isKeyMissing,

  url(path) {
    return normalizeBase(Config.RESTDB_URL) + path;
  },

  get(path, options) {
    return request(ApiClient.url(path), {method: 'GET', ...options});
  },

  post(path, body, options) {
    return request(ApiClient.url(path), {method: 'POST', body, ...options});
  },

  put(path, body, options) {
    return request(ApiClient.url(path), {method: 'PUT', body, ...options});
  },

  patch(path, body, options) {
    return request(ApiClient.url(path), {method: 'PATCH', body, ...options});
  },

  delete(path, options) {
    return request(ApiClient.url(path), {method: 'DELETE', ...options});
  },

  getUrl(url, options) {
    return request(url, {method: 'GET', ...options});
  },

  postUrl(url, body, options) {
    return request(url, {
      method: 'POST',
      body,
      timeout: UPLOAD_TIMEOUT_MS,
      ...options,
    });
  },
};

export default ApiClient;
