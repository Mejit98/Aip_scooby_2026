<template>
  <v-app>
    <v-navigation-drawer app v-model="drawer">
      <v-list-item>
        <v-list-item-content>
          <v-list-item-title class="title">
            КИПУ
          </v-list-item-title>
          <v-list-item-subtitle>
            Учебный проект
          </v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>

      <v-divider></v-divider>

      <!-- Боковое меню: таблицы только для авторизованных -->
      <v-list dense v-if="isUserLoggedIn">
        <v-list-item
          v-for="link in sidebarLinks"
          :key="link.title"
          :to="link.url"
        >
          <template v-slot:prepend>
            <v-icon :icon="link.icon"></v-icon>
          </template>
          <v-list-item-title>{{ link.title }}</v-list-item-title>
        </v-list-item>
      </v-list>

      <!-- Для неавторизованных в боковом меню ничего нет -->
    </v-navigation-drawer>

    <v-app-bar app dark color="primary">
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      <v-toolbar-title>
        <v-btn to="/" variant="text">Home</v-btn>
      </v-toolbar-title>
      <v-spacer></v-spacer>
      
      <!-- Верхнее меню: разные кнопки для разных состояний -->
      <v-toolbar-items class="hidden-sm-and-down">
        <!-- Кнопки для авторизованных -->
        <template v-if="isUserLoggedIn">
          <v-btn to="/orderss">
            <v-icon start icon="mdi-bookmark-multiple-outline"></v-icon>
            Orders
          </v-btn>
          <v-btn to="/new">
            <v-icon start icon="mdi-note-plus-outline"></v-icon>
            New ad
          </v-btn>
          <v-btn to="/list">
            <v-icon start icon="mdi-view-list-outline"></v-icon>
            My ads
          </v-btn>
          <v-btn @click="onLogout">
            <v-icon start icon="mdi-exit-to-app"></v-icon>
            Logout
          </v-btn>
        </template>

        <!-- Кнопки для неавторизованных -->
        <template v-else>
          <v-btn to="/login">
            <v-icon start icon="mdi-lock"></v-icon>
            Login
          </v-btn>
          <v-btn to="/registration">
            <v-icon start icon="mdi-face"></v-icon>
            Registration
          </v-btn>
        </template>
      </v-toolbar-items>
    </v-app-bar>
    
    <v-main>
      <v-snackbar
        v-model="error"
        multi-line
        :timeout="2000"
        color="primary"
      >
        {{ error }}
        <template v-slot:actions>
          <v-btn variant="text" @click="closeError">Close</v-btn>
        </template>
      </v-snackbar>
      <router-view></router-view>
    </v-main>
  </v-app>
</template>

<script>
export default {
  data() {
    return {
      drawer: false
    }
  },
  computed: {
    isUserLoggedIn() {
      return this.$store.getters.isUserLoggedIn
    },

    // Таблицы в боковом меню (только для админа/авторизованных)
    sidebarLinks() {
      return [
        { title: "Genre", icon: "mdi-movie-filter", url: "/genre" },
        { title: "Content", icon: "mdi-filmstrip", url: "/content" },
        { title: "Price list", icon: "mdi-cash-multiple", url: "/pricelist" },
        { title: "Price item", icon: "mdi-cash", url: "/priceitem" },
        { title: "Users", icon: "mdi-account-group", url: "/users" },
        { title: "Orders (admin)", icon: "mdi-cart", url: "/orders" },
        { title: "Order items", icon: "mdi-cart-outline", url: "/orderitems" },
        { title: "Payment", icon: "mdi-credit-card", url: "/payment" },
        { title: "Access", icon: "mdi-shield-account", url: "/access" },
        { title: "Справка", icon: "mdi-help-circle", url: "/help" },
      ]
    }
  },
  methods: {
    closeError() {
      this.$store.dispatch('clearError')
    },
    onLogout() {
      this.$store.dispatch('logoutUser')
      this.$router.push("/")
    }
  }
}
</script>