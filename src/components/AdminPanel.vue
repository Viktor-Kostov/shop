<template>
  <div class="admin-panel">
    <h2>Database Admin Panel</h2>
    
    <div class="admin-section">
      <h3>Products Management</h3>
      <div class="admin-actions">
        <button @click="loadProducts" :disabled="loading">Refresh Products</button>
        <button @click="showAddProduct = true">Add Product</button>
      </div>
      
      <div v-if="products.length > 0" class="products-grid">
        <div v-for="product in products" :key="product.id" class="product-card">
          <h4>{{ product.name }}</h4>
          <p>Price: ${{ product.price }}</p>
          <p>Stock: {{ product.quantity }}</p>
          <p>Category: {{ product.category || 'N/A' }}</p>
          <div class="product-actions">
            <button @click="editProduct(product)">Edit</button>
            <button @click="deleteProductConfirm(product.id)" class="danger">Delete</button>
          </div>
        </div>
      </div>
    </div>

    <div class="admin-section">
      <h3>Users Management</h3>
      <div class="admin-actions">
        <button @click="loadUsers" :disabled="loading">Refresh Users</button>
      </div>
      
      <div v-if="users.length > 0" class="users-list">
        <div v-for="user in users" :key="user.id" class="user-card">
          <h4>{{ user.firstName }} {{ user.lastName }}</h4>
          <p>Email: {{ user.email }}</p>
          <p>Joined: {{ new Date(user.createdAt).toLocaleDateString() }}</p>
        </div>
      </div>
    </div>

    <div class="admin-section">
      <h3>Orders Management</h3>
      <div class="admin-actions">
        <button @click="loadOrders" :disabled="loading">Refresh Orders</button>
      </div>
      
      <div v-if="orders.length > 0" class="orders-list">
        <div v-for="order in orders" :key="order.id" class="order-card">
          <h4>Order #{{ order.id.substring(0, 8) }}</h4>
          <p>Total: ${{ order.total_amount }}</p>
          <p>Status: {{ order.status }}</p>
          <p>Date: {{ new Date(order.created_at).toLocaleDateString() }}</p>
          <div class="order-actions">
            <select v-model="order.status" @change="updateOrderStatus(order.id, order.status)">
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Product Modal -->
    <div v-if="showAddProduct" class="modal-overlay" @click="showAddProduct = false">
      <div class="modal" @click.stop>
        <h3>Add New Product</h3>
        <form @submit.prevent="addProduct">
          <div class="form-group">
            <label>Name:</label>
            <input v-model="newProduct.name" required />
          </div>
          <div class="form-group">
            <label>Description:</label>
            <textarea v-model="newProduct.description"></textarea>
          </div>
          <div class="form-group">
            <label>Price:</label>
            <input v-model.number="newProduct.price" type="number" step="0.01" required />
          </div>
          <div class="form-group">
            <label>Quantity:</label>
            <input v-model.number="newProduct.quantity" type="number" required />
          </div>
          <div class="form-group">
            <label>Category:</label>
            <input v-model="newProduct.category" />
          </div>
          <div class="form-group">
            <label>Image URL:</label>
            <input v-model="newProduct.imageUrl" type="url" />
          </div>
          <div class="modal-actions">
            <button type="submit" :disabled="loading">Add Product</button>
            <button type="button" @click="showAddProduct = false">Cancel</button>
          </div>
        </form>
      </div>
    </div>

    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script>
import { 
  listProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from '../services/productService'
import apiClient from '../services/apiClient'
import { getAllOrders, updateOrderStatus } from '../services/orderService'

export default {
  name: 'AdminPanel',
  data() {
    return {
      products: [],
      users: [],
      orders: [],
      loading: false,
      error: null,
      showAddProduct: false,
      newProduct: {
        name: '',
        description: '',
        price: 0,
        quantity: 0,
        category: '',
        imageUrl: ''
      }
    }
  },
  mounted() {
    this.loadProducts()
    this.loadUsers()
    this.loadOrders()
  },
  methods: {
    async loadProducts() {
      this.loading = true
      this.error = null
      try {
        this.products = await listProducts()
      } catch (error) {
        this.error = 'Failed to load products: ' + error.message
      } finally {
        this.loading = false
      }
    },
    
    async loadUsers() {
      this.loading = true
      this.error = null
      try {
        this.users = await apiClient.getUsers()
      } catch (error) {
        this.error = 'Failed to load users: ' + error.message
      } finally {
        this.loading = false
      }
    },
    
    async loadOrders() {
      this.loading = true
      this.error = null
      try {
        this.orders = await getAllOrders()
      } catch (error) {
        this.error = 'Failed to load orders: ' + error.message
      } finally {
        this.loading = false
      }
    },
    
    async addProduct() {
      this.loading = true
      this.error = null
      try {
        await createProduct(this.newProduct)
        this.showAddProduct = false
        this.newProduct = {
          name: '',
          description: '',
          price: 0,
          quantity: 0,
          category: '',
          imageUrl: ''
        }
        await this.loadProducts()
      } catch (error) {
        this.error = 'Failed to add product: ' + error.message
      } finally {
        this.loading = false
      }
    },
    
    async deleteProductConfirm(id) {
      if (confirm('Are you sure you want to delete this product?')) {
        try {
          await deleteProduct(id)
          await this.loadProducts()
        } catch (error) {
          this.error = 'Failed to delete product: ' + error.message
        }
      }
    },
    
    async updateOrderStatus(orderId, status) {
      try {
        await updateOrderStatus(orderId, status)
        await this.loadOrders()
      } catch (error) {
        this.error = 'Failed to update order status: ' + error.message
      }
    }
  }
}
</script>

<style scoped>
.admin-panel {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.admin-section {
  margin-bottom: 40px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
}

.admin-actions {
  margin-bottom: 20px;
}

.admin-actions button {
  margin-right: 10px;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  background: #007bff;
  color: white;
  cursor: pointer;
}

.admin-actions button:hover {
  background: #0056b3;
}

.admin-actions button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.product-card,
.user-card,
.order-card {
  border: 1px solid #eee;
  border-radius: 4px;
  padding: 16px;
  background: #f9f9f9;
}

.product-actions,
.order-actions {
  margin-top: 10px;
}

.product-actions button,
.order-actions select {
  margin-right: 10px;
  padding: 4px 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.danger {
  background: #dc3545 !important;
  color: white;
}

.danger:hover {
  background: #c82333 !important;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  padding: 30px;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.modal-actions {
  margin-top: 20px;
  text-align: right;
}

.modal-actions button {
  margin-left: 10px;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.modal-actions button[type="submit"] {
  background: #28a745;
  color: white;
}

.modal-actions button[type="button"] {
  background: #6c757d;
  color: white;
}

.error {
  background: #f8d7da;
  color: #721c24;
  padding: 10px;
  border-radius: 4px;
  margin-top: 20px;
}

.users-list,
.orders-list {
  display: grid;
  gap: 15px;
}
</style>