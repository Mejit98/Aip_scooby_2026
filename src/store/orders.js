export default {
  state: {
    orders: []
  },

  mutations: {
    createOrder(state, order) {
      state.orders.push(order)
    }
  },

  actions: {
    async createOrder({ commit }, { name, phone, adId, userId }) {
      console.log(name)
      console.log(phone)
      console.log(adId)
      console.log(userId)

      commit('clearError')

      // Заглушка запроса
      let isRequestOk = true

      let promise = new Promise(function (resolve) {
        setTimeout(() => resolve('Done'), 3000)
      })

      try {
        if (isRequestOk) {
          await promise.then(() => {
            const order = {
              name,
              phone,
              adId,
              userId,
              id: Date.now()
            }
            commit('createOrder', order)
          })
        } else {
          await promise.then(() => {
            commit('setError', 'Ошибка создания заказа')
            throw 'Упс... Ошибка создания заказа'
          })
        }
      } finally {
        // важно: finally отработает в любом случае
        console.log('finally отработал')
      }
    }
  },

  getters: {
    orders(state) {
      return state.orders
    }
  }
}