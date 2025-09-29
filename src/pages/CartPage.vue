<template>
  <div class="container">
    <h2>Your Cart</h2>

    <div v-if="!cart.lines.length">Cart is empty.</div>

    <div v-else>
      <CartItem v-for="l in cart.detailed" :key="l.productId" :line="l" />

      <div class="total">Total: ${{ cart.total }}</div>

      <button @click="checkout" :disabled="processing || !cart.lines.length">
        {{ processing ? 'Processing...' : 'Checkout' }}
      </button>

      <div v-if="message" class="msg">{{ message }}</div>
    </div>
  </div>
</template>

<script>
import { useCartStore } from '../stores/cartStore'

import { useProductStore } from '../stores/productStore'

import CartItem from '../components/CartItem.vue'

export default {
  components: { CartItem },

  setup() {
    const cart = useCartStore()

    const products = useProductStore()

    const state = Vue.reactive({ processing: false, message: '' })

    async function checkout() {
      state.processing = true

      state.message = ''

      try {
        // Validate stock

        cart.lines.forEach((line) => {
          const item = products.items.find((p) => p.id === line.productId)

          if (!item || item.quantity < line.qty) {
            throw new Error(`Insufficient stock for ${item?.name || line.productId}`)
          }
        })

        // Deduct

        cart.lines.forEach((line) => {
          products.reduceStock(line.productId, line.qty)
        })

        cart.clear()

        state.message = 'Order placed!'
      } catch (e) {
        state.message = e.message
      } finally {
        state.processing = false
      }
    }

    return { cart, checkout, ...state }
  },
}
</script>

<style scoped>
.container {
  padding: 1rem;
  max-width: 640px;
}

.total {
  text-align: right;

  font-size: 1.2rem;

  margin-top: 1rem;

  font-weight: 600;
}

button {
  margin-top: 1rem;

  background: #222;

  color: #fff;

  border: none;

  padding: 0.6rem 1rem;

  cursor: pointer;

  border-radius: 4px;
}

.msg {
  margin-top: 0.75rem;
}
</style>
