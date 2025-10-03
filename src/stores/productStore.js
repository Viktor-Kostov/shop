import { defineStore } from 'pinia'

import { listProducts, decrementStock } from '../services/productService'

export const useProductStore = defineStore('products', {
  state: () => ({
    items: [],
    loading: false,
    error: null,
  }),

  actions: {
    async refresh() {
      this.loading = true
      this.error = null
      
      try {
        this.items = await listProducts()
      } catch (error) {
        this.error = error.message
        console.error('Failed to load products:', error)
      } finally {
        this.loading = false
      }
    },

    async reduceStock(id, qty) {
      try {
        await decrementStock(id, qty)
        await this.refresh()
      } catch (error) {
        this.error = error.message
        throw error
      }
    },
  },
})
