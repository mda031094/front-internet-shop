const API_URL = import.meta.env.VITE_API_GATEWAY_URL || '';

function formatApiError(payload, fallback) {
  if (!payload) {
    return fallback;
  }

  if (typeof payload.detail === 'string') {
    return payload.detail;
  }

  if (Array.isArray(payload.detail)) {
    return payload.detail
      .map((item) => {
        const field = Array.isArray(item.loc) ? item.loc.at(-1) : '';
        return field ? `${field}: ${item.msg}` : item.msg;
      })
      .join('; ');
  }

  if (payload.detail && typeof payload.detail === 'object') {
    return JSON.stringify(payload.detail);
  }

  return payload.message || fallback;
}

async function requestJson(url, options) {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
  });

  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    try {
      const payload = await response.json();
      message = formatApiError(payload, message);
    } catch {
      // Response body is optional for failed backend requests.
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function authHeaders(token) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function fetchCatalogData() {
  const [categories, products] = await Promise.all([
    requestJson(`${API_URL}/api/v1/catalog/categories`),
    requestJson(`${API_URL}/api/v1/catalog/products`),
  ]);

  return { categories, products };
}

export async function fetchCategories() {
  return requestJson(`${API_URL}/api/v1/catalog/categories`);
}

export async function fetchProductDetails(productId) {
  return requestJson(`${API_URL}/api/v1/catalog/products/${productId}`);
}

export async function postOrder(order) {
  return requestJson(`${API_URL}/api/v1/orders`, {
    body: JSON.stringify(order),
    method: 'POST',
  });
}

export async function fetchOrderTracking(orderNumber) {
  return requestJson(`${API_URL}/api/v1/orders/track/${encodeURIComponent(orderNumber)}`);
}

export async function adminLogin(credentials) {
  return requestJson(`${API_URL}/api/v1/admin/auth/login`, {
    body: JSON.stringify(credentials),
    method: 'POST',
  });
}

export async function fetchAdminProducts(token) {
  return requestJson(`${API_URL}/api/v1/admin/products`, {
    headers: authHeaders(token),
  });
}

export async function createAdminProduct(product, token) {
  return requestJson(`${API_URL}/api/v1/admin/products`, {
    body: JSON.stringify(product),
    headers: authHeaders(token),
    method: 'POST',
  });
}

export async function updateAdminProduct(productId, product, token) {
  return requestJson(`${API_URL}/api/v1/admin/products/${productId}`, {
    body: JSON.stringify(product),
    headers: authHeaders(token),
    method: 'PATCH',
  });
}

export async function deleteAdminProduct(productId, token) {
  return requestJson(`${API_URL}/api/v1/admin/products/${productId}`, {
    headers: authHeaders(token),
    method: 'DELETE',
  });
}

export async function fetchAdminOrders(token) {
  return requestJson(`${API_URL}/api/v1/admin/orders`, {
    headers: authHeaders(token),
  });
}

export async function updateAdminOrderStatus(orderId, orderStatus, token) {
  return requestJson(`${API_URL}/api/v1/admin/orders/${orderId}/status`, {
    body: JSON.stringify({ orderStatus }),
    headers: authHeaders(token),
    method: 'PATCH',
  });
}

export async function updateAdminPaymentStatus(orderId, paymentStatus, token) {
  return requestJson(`${API_URL}/api/v1/admin/orders/${orderId}/payment`, {
    body: JSON.stringify({ paymentStatus }),
    headers: authHeaders(token),
    method: 'PATCH',
  });
}
