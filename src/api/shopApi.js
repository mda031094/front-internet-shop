const CATALOG_API_URL = import.meta.env.VITE_CATALOG_API_URL || '';
const ORDER_API_URL = import.meta.env.VITE_ORDER_API_URL || '';

async function requestJson(url, options) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    try {
      const payload = await response.json();
      message = payload.detail || message;
    } catch {
      // Response body is optional for failed backend requests.
    }
    throw new Error(message);
  }

  return response.json();
}

export async function fetchCatalogData() {
  const [categories, products] = await Promise.all([
    requestJson(`${CATALOG_API_URL}/api/v1/catalog/categories`),
    requestJson(`${CATALOG_API_URL}/api/v1/catalog/products`),
  ]);

  return { categories, products };
}

export async function fetchProductDetails(productId) {
  return requestJson(`${CATALOG_API_URL}/api/v1/catalog/products/${productId}`);
}

export async function postOrder(order) {
  return requestJson(`${ORDER_API_URL}/api/v1/orders`, {
    body: JSON.stringify(order),
    method: 'POST',
  });
}

export async function fetchOrderTracking(orderNumber) {
  return requestJson(`${ORDER_API_URL}/api/v1/orders/track/${encodeURIComponent(orderNumber)}`);
}
