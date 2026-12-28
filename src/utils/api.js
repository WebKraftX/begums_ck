const TOKEN_KEY = 'begums_admin_token';

export function getAdminToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

async function apiRequest(url, options = {}) {
  const token = getAdminToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export async function fetchDishes() {
  const data = await apiRequest('/api/dishes');
  return data.dishes || [];
}

export async function fetchNextOrderNumber() {
  const data = await apiRequest('/api/orders/next-number');
  return data.order_number;
}

export async function createOrder(payload) {
  const data = await apiRequest('/api/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return data.order;
}

export async function confirmOrderSent(orderId) {
  const data = await apiRequest(`/api/orders/${orderId}/confirm-sent`, {
    method: 'POST',
  });
  return data.order;
}

export async function loginOwner(email, password) {
  const data = await apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  if (data.token) {
    setAdminToken(data.token);
  }
  return data.user;
}

export async function fetchCurrentOwner() {
  const data = await apiRequest('/api/auth/me');
  return data.user;
}

export async function fetchOrders() {
  const data = await apiRequest('/api/orders');
  return data.orders || [];
}

export async function updateOrderStatus(orderId, status) {
  const data = await apiRequest(`/api/orders/${orderId}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
  return data.order;
}

export async function fetchSettings() {
  const data = await apiRequest('/api/settings');
  return data.settings;
}

export async function updateSettings(payload) {
  const data = await apiRequest('/api/settings', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
  return data.settings;
}
