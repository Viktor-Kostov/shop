import { defineStore } from 'pinia'
import { useUserStore } from './userStore'
import { 
  addToCart, 
  removeFromCart, 
  updateCartItemQuantity,
  getCartItems, 
  clearCart, 
  getCartTotal, 
  getCartItemCount 
} from '../services/cartService'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),

  getters: {
    detailed: (state) => state.items,
    // Alias to keep compatibility with components expecting cart.lines
    lines: (state) => state.items,
    total: (state) => getCartTotal(state.items).toFixed(2),
    totalItems: (state) => getCartItemCount(state.items),
    isEmpty: (state) => state.items.length === 0
  },

  actions: {
    async loadCart() {
      const userStore = useUserStore()
      if (!userStore.isAuthenticated) {
        this.items = []
        return
      }

      this.loading = true
      this.error = null

      try {
        this.items = await getCartItems(userStore.currentUser.id)
      } catch (error) {
        this.error = error.message
        console.error('Failed to load cart:', error)
      } finally {
        this.loading = false
      }
    },

    async add(productId, qty = 1) {
      const userStore = useUserStore()
      if (!userStore.isAuthenticated) {
        throw new Error('Please log in to add items to cart')
      }

      this.loading = true
      this.error = null

      try {
        this.items = await addToCart(userStore.currentUser.id, productId, qty)
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async setQty(productId, qty) {
      const userStore = useUserStore()
      if (!userStore.isAuthenticated) return

      this.loading = true
      this.error = null

      try {
        if (qty <= 0) {
          this.items = await removeFromCart(userStore.currentUser.id, productId)
        } else {
          this.items = await updateCartItemQuantity(userStore.currentUser.id, productId, qty)
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async clear() {
      const userStore = useUserStore()
      if (!userStore.isAuthenticated) return

      this.loading = true
      this.error = null

      try {
        this.items = await clearCart(userStore.currentUser.id)
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})
