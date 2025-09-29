<template>
  <NavBar />

  <router-view />
</template>

<script>
import NavBar from './components/NavBar.vue'

export default { components: { NavBar } }
</script>

<style>
body,
html,
#app {
  margin: 0;

  font-family: system-ui, Arial, sans-serif;

  background: #f6f7f9;

  color: #222;
}
</style>
