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

/* import Cerebras from '@cerebras/cerebras_cloud_sdk';

const cerebras = new Cerebras({
  apiKey: process.env.CEREBRAS_API_KEY
});

async function main() {
  const completion = await cerebras.chat.completions.create({
    messages: [{"role":"user","content":"Why is fast inference important?"}],
    model: 'llama-3.3-70b',
    max_completion_tokens: 1024,
    temperature: 0.2,
    top_p: 1,
    stream: false
  });

  console.log(completion.choices[0].message.content)
}

main();
 */
