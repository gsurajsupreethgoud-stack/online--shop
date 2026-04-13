import axiosInstance from './axiosInstance'

// Product services
export const productService = {
  getAll: (params = {}) => axiosInstance.get('/products', { params }),
  getById: (id) => axiosInstance.get(`/products/${id}`),
  create: (data) => axiosInstance.post('/products', data),
  update: (id, data) => axiosInstance.put(`/products/${id}`, data),
  delete: (id) => axiosInstance.delete(`/products/${id}`)
}

// Auth services
export const authService = {
  login: (email, password) => axiosInstance.post('/auth/login', { email, password }),
  register: (userData) => axiosInstance.post('/auth/register', userData),
  logout: () => {
    localStorage.removeItem('token')
    return Promise.resolve()
  },
  getCurrentUser: () => axiosInstance.get('/auth/me'),
  getToken: () => localStorage.getItem('token')
}

// Order services
export const orderService = {
  getAll: () => axiosInstance.get('/orders'),
  getById: (id) => axiosInstance.get(`/orders/${id}`),
  create: (orderData) => axiosInstance.post('/orders', orderData),
  update: (id, data) => axiosInstance.put(`/orders/${id}`, data),
  delete: (id) => axiosInstance.delete(`/orders/${id}`)
}

// Cart services (integration with backend)
export const cartService = {
  checkout: (cartItems, totalAmount, shippingAddress) =>
    orderService.create({
      items: cartItems,
      totalAmount,
      shippingAddress,
      paymentMethod: 'card'
    })
}
