import { http } from './client';

export const authApi = {
  login: payload => http.post('/api/store-admin/auth/login', payload),
  me: () => http.get('/api/store-admin/auth/me')
};
export const storeApi = {
  current: () => http.get('/api/store-admin/current'),
  update: payload => http.patch('/api/store-admin/current', payload)
};
export const categoryApi = {
  list: () => http.get('/api/store-admin/categories'),
  get: id => http.get(`/api/store-admin/categories/${id}`),
  create: payload => http.post('/api/store-admin/categories', payload),
  update: (id, payload) => http.put(`/api/store-admin/categories/${id}`, payload),
  remove: id => http.delete(`/api/store-admin/categories/${id}`)
};
export const productApi = {
  list: () => http.get('/api/store-admin/products'),
  get: id => http.get(`/api/store-admin/products/${id}`),
  create: payload => http.post('/api/store-admin/products', payload),
  update: (id, payload) => http.put(`/api/store-admin/products/${id}`, payload),
  remove: id => http.delete(`/api/store-admin/products/${id}`)
};
export const inventoryApi = {
  get: productId => http.get(`/api/store-admin/products/${productId}/inventory`),
  create: (productId, payload) => http.post(`/api/store-admin/products/${productId}/inventory`, payload),
  adjust: (productId, payload) => http.patch(`/api/store-admin/products/${productId}/inventory/adjust`, payload)
};
export const orderApi = {
  list: params => http.get('/api/store-admin/orders', { params }),
  summary: () => http.get('/api/store-admin/orders/summary'),
  get: id => http.get(`/api/store-admin/orders/${id}`),
  updateStatus: (id, payload) => http.patch(`/api/store-admin/orders/${id}/status`, payload),
  collectCod: (id, payload) => http.patch(`/api/store-admin/orders/${id}/payment/collect-cod`, payload)
};
export const reviewApi = {
  list: params => http.get('/api/store-admin/reviews', { params }),
  get: id => http.get(`/api/store-admin/reviews/${id}`),
  moderate: (id, payload) => http.patch(`/api/store-admin/reviews/${id}/moderation`, payload),
  remove: id => http.delete(`/api/store-admin/reviews/${id}`)
};
