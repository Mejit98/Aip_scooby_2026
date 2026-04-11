import { createStore } from 'vuex'
import ads from './ads'
import user from './user'
import shared from './shared'
import { createRouter, createWebHistory } from 'vue-router'
import AuthGuard from './auth_guard'

const store = createStore({
modules:{
ads,user, shared
}
})
const routes = [
{
path:"/list",
name:"list",
component: AdListView,
beforeEnter: AuthGuard
},
{
path:"/new",
name:"newAd",
component: NewAdView,
beforeEnter: AuthGuard
},
{
path: "/orders",
name: "orders",
component: OrdersView,
beforeEnter: AuthGuard
}
]
const router = createRouter({
history: createWebHistory(process.env.BASE_URL),
routes
})

export default store;