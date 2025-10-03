import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Initialize user store after mounting
import { useUserStore } from './stores/userStore'
import { useProductStore } from './stores/productStore'

app.mount('#app')

// Initialize stores after app is mounted
const userStore = useUserStore()
const productStore = useProductStore()

userStore.initialize()
productStore.refresh()
