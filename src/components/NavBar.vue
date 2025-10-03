<template>
  <nav class="nav">
    <router-link to="/">Store</router-link>
    <router-link to="/products">Products</router-link>
    <router-link to="/cart">Cart ({{ cart.totalItems }})</router-link>

    <span class="spacer" />

    <template v-if="user.isAuthenticated">
      <router-link to="/admin">Admin</router-link>
      <span>Hi, {{ user.fullName }}</span>
      <button @click="logout">Logout</button>
    </template>

    <template v-else>
      <router-link to="/login">Login</router-link>
      <router-link to="/register">Register</router-link>
    </template>
  </nav>
</template>

<script>
import { useUserStore } from '../stores/userStore'

import { useCartStore } from '../stores/cartStore'

export default {
  setup() {
    const user = useUserStore()

    const cart = useCartStore()

    function logout() {
      user.logout()
    }

    return { user, cart, logout }
  },
}
</script>

<style scoped>
.nav {
  display: flex;

  gap: 1rem;

  align-items: center;

  padding: 0.75rem 1rem;

  background: #222;

  color: #fff;
}

.nav a {
  color: #9fe7c2;

  text-decoration: none;
}

.nav a.router-link-active {
  text-decoration: underline;
}

.spacer {
  flex: 1;
}

button {
  background: #ff6666;

  border: none;

  padding: 0.4rem 0.8rem;

  cursor: pointer;

  color: #fff;

  border-radius: 4px;
}
</style>
