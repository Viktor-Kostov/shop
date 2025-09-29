import { defineStore } from 'pinia'

import { listProducts, decrementStock } from '../services/productService'

export const useProductStore = defineStore('products', {
  state: () => ({
    items: listProducts(),
  }),

  actions: {
    refresh() {
      this.items = listProducts()
    },

    reduceStock(id, qty) {
      decrementStock(id, qty)

      this.refresh()
    },
  },
})
