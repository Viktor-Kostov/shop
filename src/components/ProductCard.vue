<template>
  <div class="card">
    <h3>{{ product.name }}</h3>

    <p class="price">${{ product.price.toFixed(2) }}</p>

    <p class="stock" :class="{ low: product.quantity < 5 }">Stock: {{ product.quantity }}</p>

    <button :disabled="product.quantity === 0" @click="addToCart">Add</button>
  </div>
</template>

<script>
import { useCartStore } from '../stores/cartStore'

export default {
  props: { product: { type: Object, required: true } },

  setup(props) {
    const cart = useCartStore()

    function addToCart() {
      if (props.product.quantity > 0) {
        cart.add(props.product.id, 1)
      }
    }

    return { addToCart }
  },
}
</script>

<style scoped>
.card {
  border: 1px solid #ddd;

  padding: 0.75rem;

  border-radius: 6px;

  background: #fff;

  display: flex;

  flex-direction: column;

  gap: 0.5rem;
}

.price {
  font-weight: bold;
}

.stock.low {
  color: #d9534f;
}

button {
  background: #42b883;

  border: none;

  color: #fff;

  padding: 0.5rem;

  border-radius: 4px;

  cursor: pointer;
}

button:disabled {
  background: #999;

  cursor: not-allowed;
}
</style>
