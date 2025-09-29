import { defineStore } from 'pinia'

import { useProductStore } from './productStore'

export const useCartStore = defineStore('cart', {
  state: () => ({
    lines: [], // { productId, qty }
  }),

  getters: {
    detailed(state) {
      const prodStore = useProductStore()

      return state.lines.map((l) => {
        const p = prodStore.items.find((i) => i.id === l.productId)

        return {
          productId: l.productId,

          name: p?.name,

          price: p?.price,

          qty: l.qty,

          lineTotal: p ? +(p.price * l.qty).toFixed(2) : 0,
        }
      })
    },

    total() {
      return this.detailed.reduce((sum, l) => sum + l.lineTotal, 0).toFixed(2)
    },

    totalItems() {
      return this.lines.reduce((sum, l) => sum + l.qty, 0)
    },
  },

  actions: {
    add(productId, qty = 1) {
      const line = this.lines.find((l) => l.productId === productId)

      if (line) line.qty += qty
      else this.lines.push({ productId, qty })
    },

    setQty(productId, qty) {
      const line = this.lines.find((l) => l.productId === productId)

      if (!line) return

      if (qty <= 0) {
        this.lines = this.lines.filter((l) => l.productId !== productId)
      } else {
        line.qty = qty
      }
    },

    clear() {
      this.lines = []
    },
  },
})
