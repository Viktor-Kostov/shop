<template>
  <div class="grid">
    <ProductCard v-for="p in products.items" :key="p.id" :product="p" />
  </div>
</template>

<script>
import { useProductStore } from '../stores/productStore'

import ProductCard from './ProductCard.vue'

export default {
  components: { ProductCard },

  setup() {
    const products = useProductStore()

    return { products }
  },
}
</script>

<style scoped>
.grid {
  display: grid;

  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));

  gap: 1rem;

  padding: 1rem;
}
</style>
