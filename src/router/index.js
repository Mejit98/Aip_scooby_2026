import { createRouter, createWebHistory } from 'vue-router'

// public
import HomeView from '../views/HomeView.vue'
import AdListView from '../views/Ads/AdListView.vue'
import AdView from '../views/Ads/AdView.vue'
import NewAdView from '../views/Ads/NewAdView.vue'

// auth
import LoginView from '../views/Auth/LoginView.vue'
import RegistrationView from '../views/Auth/RegistrationView.vue'

// user
import OrdersView from '../views/User/OrdersView.vue'
import HelpView from '@/views/User/HelpView.vue'
// guard
import AuthGuard from './auth_guard'

// admin
import GenreView from '@/views/GenreView.vue'
import ContentView from '@/views/ContentView.vue'
import PriceListView from '@/views/PriceListView.vue'
import PriceItemView from '@/views/PriceItemView.vue'
import UsersView from '@/views/UsersView.vue'
import DbOrdersView from '@/views/DbOrdersView.vue'
import OrderItemsView from '@/views/OrderItemsView.vue'
import PaymentView from '@/views/PaymentView.vue'
import AccessView from '@/views/AccessView.vue'


const routes = [
  // HOME
  { path: '/', redirect: '/home' },
  { path: '/home', name: 'home', component: HomeView },

  // ADS
  { path: '/ad/:id', name: 'ad', component: AdView, props: true },

  {
    path: '/list',
    name: 'list',
    component: AdListView,
    beforeEnter: AuthGuard
  },

  {
    path: '/new',
    name: 'newAd',
    component: NewAdView,
    beforeEnter: AuthGuard
  },

  // AUTH
  { path: '/login', name: 'login', component: LoginView },
  { path: '/registration', name: 'reg', component: RegistrationView },

  // USER
  {
    path: '/orderss',
    name: 'userOrders',
    component: OrdersView,
    beforeEnter: AuthGuard
  },
  { path: '/help', name: 'help', component: HelpView },

  // ADMIN (ВАЖНО: отдельная зона)
  { path: '/genre', component: GenreView },
  { path: '/content', component: ContentView },
  { path: '/pricelist', component: PriceListView },
  { path: '/priceitem', component: PriceItemView },
  { path: '/users', component: UsersView },
  { path: '/orders', component: DbOrdersView},
  { path: '/orderitems', component: OrderItemsView },
  { path: '/payment', component: PaymentView },
  { path: '/access', component: AccessView },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router