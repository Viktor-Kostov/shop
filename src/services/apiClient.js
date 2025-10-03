const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

class ApiClient {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body)
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `HTTP ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error)
      throw error
    }
  }

  // Auth endpoints
  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: userData,
    })
  }

  async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: { email, password },
    })
  }

  async getCurrentUser(userId) {
    return this.request(`/auth/me/${userId}`)
  }

  // Product endpoints
  async getProducts() {
    return this.request('/products')
  }

  async getProduct(id) {
    return this.request(`/products/${id}`)
  }

  async createProduct(productData) {
    return this.request('/products', {
      method: 'POST',
      body: productData,
    })
  }

  async updateProduct(id, productData) {
    return this.request(`/products/${id}`, {
      method: 'PUT',
      body: productData,
    })
  }

  async deleteProduct(id) {
    return this.request(`/products/${id}`, {
      method: 'DELETE',
    })
  }

  async updateProductStock(id, amount) {
    return this.request(`/products/${id}/stock`, {
      method: 'PATCH',
      body: { amount },
    })
  }

  // Cart endpoints
  async getCart(userId) {
    return this.request(`/cart/${userId}`)
  }

  async addToCart(userId, productId, quantity = 1) {
    return this.request(`/cart/${userId}/items`, {
      method: 'POST',
      body: { productId, quantity },
    })
  }

  async updateCartItem(userId, productId, quantity) {
    return this.request(`/cart/${userId}/items/${productId}`, {
      method: 'PUT',
      body: { quantity },
    })
  }

  async removeFromCart(userId, productId) {
    return this.request(`/cart/${userId}/items/${productId}`, {
      method: 'DELETE',
    })
  }

  async clearCart(userId) {
    return this.request(`/cart/${userId}`, {
      method: 'DELETE',
    })
  }

  // Order endpoints
  async createOrder(userId) {
    return this.request('/orders', {
      method: 'POST',
      body: { userId },
    })
  }

  async getOrder(orderId) {
    return this.request(`/orders/${orderId}`)
  }

  async getUserOrders(userId) {
    return this.request(`/orders/user/${userId}`)
  }

  async getAllOrders() {
    return this.request('/orders')
  }

  async updateOrderStatus(orderId, status) {
    return this.request(`/orders/${orderId}/status`, {
      method: 'PATCH',
      body: { status },
    })
  }

  // User endpoints
  async getUsers() {
    return this.request('/users')
  }

  async getUser(id) {
    return this.request(`/users/${id}`)
  }
}

export default new ApiClient()