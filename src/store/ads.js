export default {
state: {
    ads: [
        {
          title: "First",
          desc: "First Desc",
          promo: true,
          src: "https://avatars.mds.yandex.net/i?id=e4efd9f597f706297684b673357660cf_l-3887886-images-thumbs&n=13",
          id: "1",
          userId: "1"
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
mutations: {},
actions: {},
getters: {
    ads(state) {
			return state.ads
		},
		promoAds(state) {
			return state.ads.filter(ad => {
				return ad.promo
			})
		},
		myAds(state) {
			return state.ads
    },
    adById(state) {
      return id => {
        return state.ads.find(ad => ad.id == id)
      }
    }


}
}
