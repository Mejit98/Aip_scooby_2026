export default {
  state: {
    ads: [
      {
        title: "First",
        desc: "First Desc",
        promo: true,
        src: "https://avatars.mds.yandex.net/i?id=e4efd9f597f706297684b673357660cf_l-3887886-images-thumbs&n=13",
        id: "1",
        userId: "medzitsejthalilov@gmail.com"
      },
      {
        title: "Second",
        desc: "Second Desc",
        promo: true,
        src: "https://avatars.mds.yandex.net/i?id=efd5ce243ced6c13e1180f83204e55f7_l-10964795-images-thumbs&n=13",
        id: "2",
        userId: "2"
      },
      {
        title: "Third",
        desc: "Third Desc",
        promo: true,
        src: "https://avatars.mds.yandex.net/i?id=7d587ef8f10d88a3d02763941642a61d_l-5299402-images-thumbs&n=13",
        id: "3",
        userId: "3"
      },
      {
        title: "Fourth",
        desc: "Fourth Desc",
        promo: true,
        src: "https://avatars.mds.yandex.net/i?id=d3094972bb0a4646c81e3c9045f78791_l-3832767-images-thumbs&n=13",
        id: "4",
        userId: "4"
      }
    ]
  },

  mutations: {
    createAd(state, payload) {
      state.ads.push(payload)
    },

    loadAds(state, payload) {
      state.ads = payload
    },

    updateAd(state, { title, desc, id }) {
      const ad = state.ads.find(a => a.id === id)
      if (!ad) return

      ad.title = title
      ad.desc = desc
    }
  },

  actions: {
    async createAd({ commit, getters }, payload) {
      payload.id = Math.random().toString()
      payload.userId = getters.user != null ? getters.user.id : "1"

      commit("clearError")
      commit("setLoading", true)

      let isRequestOk = true

      let promise = new Promise(resolve => {
        setTimeout(() => resolve("Done"), 3000)
      })

      if (isRequestOk) {
        await promise.then(() => {
          commit("createAd", payload)
          commit("setLoading", false)
        })
      } else {
        await promise.then(() => {
          commit("setLoading", false)
          commit("setError", "Ошибка создания объявления")
          throw "Упс... Ошибка создания объявления"
        })
      }
    },

    async updateAd({ commit }, { title, desc, id }) {
      commit("clearError")
      commit("setLoading", true)

      let isRequestOk = true

      let promise = new Promise(resolve => {
        resolve("Done")
      })

      if (isRequestOk) {
        await promise.then(() => {
          commit("updateAd", { title, desc, id })
          commit("setLoading", false)
        })
      } else {
        await promise.then(() => {
          commit("setLoading", false)
          commit("setError", "Ошибка редактирования объявления")
          throw "Упс... Ошибка редактирования объявления"
        })
      }
    }
  },

  getters: {
    ads(state) {
      return state.ads
    },

    promoAds(state) {
      return state.ads.filter(ad => ad.promo)
    },

    myAds(state, getters, rootState, rootGetters) {
  const user = rootGetters['user/user']

  if (!user) return []

  return state.ads.filter(ad => ad.userId == user.id)
},

    adById(state) {
      return id => {
        return state.ads.find(ad => ad.id == id)
      }
    }
  }
}