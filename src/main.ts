import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@mdi/font/css/materialdesignicons.css'

import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'

const redirect = new URLSearchParams(window.location.search).get('redirect')

if (redirect) {
  window.history.replaceState(null, '', redirect)
}

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)
app.mount('#app')
