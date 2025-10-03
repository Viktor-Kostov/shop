<template>
  <div class="admin-page">
    <h1>Admin Dashboard</h1>
    <AdminPanel />
  </div>
</template>

<script>
import AdminPanel from '../components/AdminPanel.vue'

export default {
  name: 'AdminPage',
  components: {
    AdminPanel
  }
}
</script>

<style scoped>
.admin-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20px 0;
}

.admin-page h1 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}
</style>