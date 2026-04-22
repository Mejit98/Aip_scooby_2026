import { createApp } from 'vue';
import App from './App.vue'
import vuetify from './plugins/vuetify'
import { loadFonts } from './plugins/webfontloader'
import router from './router'
import store from './store'
import BuyAdModal from './views/Shared/BuyAdModal'

// Импорт Bootstrap (ДОБАВЬ ЭТИ 3 СТРОКИ)
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

loadFonts()

createApp(App)
  .use(router)
  .use(store)
  .use(vuetify)
  .component("buy-ad-modal", BuyAdModal)
  .mount('#app')