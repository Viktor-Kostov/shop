import { defineStore } from 'pinia'

import { registerUser, loginUser, logoutUser, getCurrentUser } from '../services/authService'

export const useUserStore = defineStore('user', {
  state: () => ({
    currentUser: null,
    loading: false,
    error: null,
    initialized: false,
  }),

  getters: {
    isAuthenticated: (s) => !!s.currentUser,
    fullName: (s) => (s.currentUser ? `${s.currentUser.firstName} ${s.currentUser.lastName}` : ''),
  },

  actions: {
    async initialize() {
      if (this.initialized) return
      
      this.loading = true
      try {
        this.currentUser = await getCurrentUser()
        
        if (this.currentUser) {
          // Load cart after getting current user
          const { useCartStore } = await import('./cartStore')
          const cartStore = useCartStore()
          await cartStore.loadCart()
        }
      } catch (error) {
        console.error('Failed to initialize user:', error)
      } finally {
        this.loading = false
        this.initialized = true
      }
    },

    async register(payload) {
      this.error = null
      this.loading = true

      try {
        this.currentUser = await registerUser(payload)
        
        // Load cart after successful registration
        const { useCartStore } = await import('./cartStore')
        const cartStore = useCartStore()
        await cartStore.loadCart()
      } catch (e) {
        this.error = e.message
        throw e
      } finally {
        this.loading = false
      }
    },

    async login(email, password) {
      this.error = null
      this.loading = true

      try {
        this.currentUser = await loginUser(email, password)
        
        // Load cart after successful login
        const { useCartStore } = await import('./cartStore')
        const cartStore = useCartStore()
        await cartStore.loadCart()
      } catch (e) {
        this.error = e.message
        throw e
      } finally {
        this.loading = false
      }
    },

    async logout() {
      logoutUser()
      this.currentUser = null
      
      // Clear cart after logout
      const { useCartStore } = await import('./cartStore')
      const cartStore = useCartStore()
      cartStore.items = []
    },
  },
})
