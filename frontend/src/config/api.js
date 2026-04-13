// API base configuration for frontend integration
const API_BASE_URL = process.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

export const api = {
  // Products endpoints
  products: {
    getAll: `${API_BASE_URL}/products`,
    getById: (id) => `${API_BASE_URL}/products/${id}`,
    create: `${API_BASE_URL}/products`,
    update: (id) => `${API_BASE_URL}/products/${id}`,
    delete: (id) => `${API_BASE_URL}/products/${id}`
  },

  // Auth endpoints
  auth: {
    login: `${API_BASE_URL}/auth/login`,
    register: `${API_BASE_URL}/auth/register`,
    logout: `${API_BASE_URL}/auth/logout`,
    getMe: `${API_BASE_URL}/auth/me`
  },

  // Orders endpoints
  orders: {
    getAll: `${API_BASE_URL}/orders`,
    getById: (id) => `${API_BASE_URL}/orders/${id}`,
    create: `${API_BASE_URL}/orders`,
    update: (id) => `${API_BASE_URL}/orders/${id}`,
    delete: (id) => `${API_BASE_URL}/orders/${id}`
  }
}

// Example usage in frontend components:
/*
import axios from 'axios'
import { api } from './config/api'

// Get all products
const fetchProducts = async () => {
  try {
    const response = await axios.get(api.products.getAll)
    console.log(response.data)
  } catch (error) {
    console.error('Error fetching products:', error)
  }
}

// Login user
const loginUser = async (email, password) => {
  try {
    const response = await axios.post(api.auth.login, { email, password })
    localStorage.setItem('token', response.data.token)
  } catch (error) {
    console.error('Login error:', error)
  }
}

// Get user orders
const fetchUserOrders = async (token) => {
  try {
    const response = await axios.get(api.orders.getAll, {
      headers: { Authorization: `Bearer ${token}` }
    })
    console.log(response.data)
  } catch (error) {
    console.error('Error fetching orders:', error)
  }
}
*/
