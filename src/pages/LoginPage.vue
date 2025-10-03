<template>
  <div class="wrap">
    <h2>Login</h2>

    <AuthForm :loading="user.loading" :error="user.error" :submitLabel="'Login'" :onSubmit="submit">
      <input v-model="email" type="email" placeholder="Email" required />

      <input v-model="password" type="password" placeholder="Password" required />
    </AuthForm>

    <p style="margin-top: 1rem">No account? <router-link to="/register">Register</router-link></p>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '../stores/userStore'

import AuthForm from '../components/AuthForm.vue'

import { validateLogin } from '../utils/validation'

export default {
  components: { AuthForm },

  setup() {
    const user = useUserStore()
    const router = useRouter()
    const route = useRoute()

    const email = ref('')
    const password = ref('')

    async function submit() {
      const err = validateLogin(email.value, password.value)

      if (err) {
        user.error = err
        return
      }

      try {
        await user.login(email.value, password.value)

        router.push(route.query.redirect || '/')
      } catch {}
    }

    return { user, email, password, submit }
  },
}
</script>

<style scoped>
.wrap {
  padding: 2rem;
}
</style>
