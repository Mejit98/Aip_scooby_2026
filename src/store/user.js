class User {
  constructor(id, email, password) {
    this.id = id
    this.email = email
    this.password = password
  }
}

export default {
  state: {
    user: null
  },

  mutations: {
    setUser(state, payload) {
      console.log(payload)
      state.user = payload
    }
  },

  actions: {
    async registerUser({ commit }, { email, password }) {
      commit('clearError')
      commit('setLoading', true)

      try {
        await new Promise(resolve => setTimeout(resolve, 3000))

        const user = new User(1, email, password)

        commit('setUser', user)
        commit('setLoading', false)

        return user
      } catch (e) {
        commit('setLoading', false)
        commit('setError', 'Ошибка регистрации')
        throw e
      }
    },

    async loginUser({ commit }, { email, password }) {
      commit('clearError')
      commit('setLoading', true)

      try {
        await new Promise(resolve => setTimeout(resolve, 3000))

        const user = new User(1, email, password)

        commit('setUser', user)
        commit('setLoading', false)

        return user
      } catch (e) {
        commit('setLoading', false)
        commit('setError', 'Ошибка логина или пароля')
        throw e
      }
    },

    logoutUser({ commit }) {
      commit('setUser', null)
    }
  },

  getters: {
    user(state) {
      return state.user
    },

    isUserLoggedIn(state) {
      return state.user !== null
    }
  }
}