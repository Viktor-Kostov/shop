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
import { useUserStore } from '../stores/userStore'

import AuthForm from '../components/AuthForm.vue'

import { validateLogin } from '../utils/validation'

export default {
  components: { AuthForm },

  setup(_, { router, route }) {
    const user = useUserStore()

    const state = Vue.reactive({ email: '', password: '' })

    async function submit() {
      const err = validateLogin(state.email, state.password)

      if (err) {
        user.error = err
        return
      }

      try {
        await user.login(state.email, state.password)

        router.push(route.query.redirect || '/')
      } catch {}
    }

    return { user, ...state, submit }
  },
}
</script>

<style scoped>
.wrap {
  padding: 2rem;
}
</style>
