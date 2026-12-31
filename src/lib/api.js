const API_BASE = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api').replace(/\/$/, '')
const TOKEN_KEY = 'bj_admin_token'

export const formatRp = (n) =>
  'Rp' + Number(n || 0).toLocaleString('id-ID')

export const getAdminToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

export const setAdminToken = (token) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {
    // abaikan jika storage tidak tersedia
  }
}

async function request(path, options = {}) {
  const { method = 'GET', body, formData, auth = false } = options
  const headers = {
    Accept: 'application/json',
  }
  if (body !== undefined && !formData) {
    headers['Content-Type'] = 'application/json'
  }
  if (auth) {
    const token = getAdminToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let res
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: formData || (body !== undefined ? JSON.stringify(body) : undefined),
    })
  } catch {
    throw new Error('Tidak dapat terhubung ke server API. Pastikan backend Laravel sudah berjalan.')
  }

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 404 && /^The route .+ could not be found\.?$/i.test(String(data?.message || ''))) {
      throw new Error('Endpoint ini belum tersedia di backend hosting. Perbarui route Laravel, lalu jalankan php artisan optimize:clear di folder backend.')
    }
    const firstError =
      data?.errors && Object.values(data.errors).flat()[0]
    throw new Error(firstError || data?.message || `Permintaan gagal (${res.status}).`)
  }
  return data
}

export const api = {
  // Publik
  getProducts: () => request('/products'),
  getSiteContent: () => request('/site-content'),
  createOrder: (payload) => request('/orders', { method: 'POST', body: payload }),
  trackOrder: (code) => request(`/orders/track/${encodeURIComponent(code.trim().toUpperCase())}`),
  createResellerInquiry: (payload) => request('/reseller-inquiries', { method: 'POST', body: payload }),

  // Admin Auth
  login: (payload) => request('/admin/login', { method: 'POST', body: payload }),
  logout: () => request('/admin/logout', { method: 'POST', auth: true }),
  me: () => request('/admin/me', { auth: true }),

  // Admin Produk
  adminProducts: () => request('/admin/products', { auth: true }),
  createProduct: (payload) => request('/admin/products', { method: 'POST', body: payload, auth: true }),
  updateProduct: (id, payload) => request(`/admin/products/${id}`, { method: 'PUT', body: payload, auth: true }),
  deleteProduct: (id) => request(`/admin/products/${id}`, { method: 'DELETE', auth: true }),
  toggleProductStock: (id) => request(`/admin/products/${id}/toggle-stock`, { method: 'PATCH', auth: true }),
  adminSiteContent: () => request('/admin/site-content', { auth: true }),
  saveSiteContent: (payload) => request('/admin/site-content', { method: 'PUT', body: payload, auth: true }),
  uploadSiteLogo: (file) => {
    const formData = new FormData()
    formData.append('logo', file)
    return request('/admin/site-content/logo', { method: 'POST', formData, auth: true })
  },
  uploadSiteImage: (file, kind) => {
    const formData = new FormData()
    formData.append('image', file)
    formData.append('kind', kind)
    return request('/admin/site-content/image', { method: 'POST', formData, auth: true })
  },

  // Admin Pesanan
  adminOrders: (status = '') =>
    request(`/admin/orders${status ? `?status=${encodeURIComponent(status)}` : ''}`, { auth: true }),
  updateOrderStatus: (id, status) =>
    request(`/admin/orders/${id}/status`, { method: 'PATCH', body: { status }, auth: true }),

  // Admin Reseller
  adminResellers: () => request('/admin/reseller-inquiries', { auth: true }),
  updateResellerStatus: (id, status) =>
    request(`/admin/reseller-inquiries/${id}/status`, { method: 'PATCH', body: { status }, auth: true }),
}
