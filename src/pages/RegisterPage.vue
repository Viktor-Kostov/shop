<template>
  <div class="wrap">
    <h2>Register</h2>

    <AuthForm
      :loading="user.loading"
      :error="user.error"
      submitLabel="Create Account"
      :onSubmit="submit"
    >
      <input v-model="firstName" placeholder="First Name" required />

      <input v-model="lastName" placeholder="Last Name" required />

      <input v-model="email" type="email" placeholder="Email" required />

      <input v-model="password" type="password" placeholder="Password (min 6)" required />
    </AuthForm>

    <p style="margin-top: 1rem">Have an account? <router-link to="/login">Login</router-link></p>
  </div>
</template>

<script>
import { useUserStore } from '../stores/userStore'

import AuthForm from '../components/AuthForm.vue'

import { validateRegistration } from '../utils/validation'

export default {
  components: { AuthForm },

  setup(_, { router }) {
    const user = useUserStore()

    const state = Vue.reactive({
      firstName: '',

      lastName: '',

      email: '',

      password: '',
    })

    async function submit() {
      const err = validateRegistration(state)

      if (err) {
        user.error = err
        return
      }

      try {
        await user.register(state)

        router.push('/')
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
