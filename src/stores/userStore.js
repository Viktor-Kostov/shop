import { defineStore } from 'pinia'

import { registerUser, loginUser, logoutUser, getCurrentUser } from '../services/authService'

export const useUserStore = defineStore('user', {
  state: () => ({
    currentUser: getCurrentUser(),

    loading: false,

    error: null,
  }),

  getters: {
    isAuthenticated: (s) => !!s.currentUser,

    fullName: (s) => (s.currentUser ? `${s.currentUser.firstName} ${s.currentUser.lastName}` : ''),
  },

  actions: {
    async register(payload) {
      this.error = null

      this.loading = true

      try {
        this.currentUser = registerUser(payload)
      } catch (e) {
        this.error = e.message

        throw e
      } finally {
        this.loading = false
      }
    },

    async login(email, password) {
      this.error = null

      this.loading = true

      try {
        this.currentUser = loginUser(email, password)
      } catch (e) {
        this.error = e.message

        throw e
      } finally {
        this.loading = false
      }
    },

    logout() {
      logoutUser()

      this.currentUser = null
    },
  },
})
