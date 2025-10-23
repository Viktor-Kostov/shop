<template>
  <div class="line">
    <span>{{ line.name }}</span>
    <input type="number" min="0" :value="line.quantity" @input="update($event.target.value)" />
    <span>${{ (line.price * line.quantity).toFixed(2) }}</span>
  </div>
</template>

<script>
import { useCartStore } from '../stores/cartStore'

export default {
  props: { line: { type: Object, required: true } },

  setup(props) {
    const cart = useCartStore()

    function update(val) {
      const qty = parseInt(val, 10) || 0
      // API returns productId; keep backward compatibility if product_id present
      const pid = props.line.productId || props.line.product_id
      cart.setQty(pid, qty)
    }

    return { update }
  },
}
</script>

<style scoped>
.line {
  display: grid;

  grid-template-columns: 1fr 80px 80px;

  gap: 1rem;

  align-items: center;

  padding: 0.5rem 0;

  border-bottom: 1px solid #eee;
}

input {
  width: 70px;

  padding: 0.25rem;
}
</style>
