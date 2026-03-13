<template>
  <v-container>
    <v-row>
      <v-col cols="8" offset="2">
        <h1 class="text--secondary mb-3 mt-3">Create Ad</h1>
        
        <v-form v-model="valid" ref="form" validation>
          <v-text-field
            name="title"
            label="Ad Title"
            type="text"
            v-model="title"
            :rules="[(v) => !!v || 'Title is required']"
          ></v-text-field>
          <v-textarea
            name="description"
            label="Ad Description"
            type="text"
            v-model="description"
            :rules="[(v) => !!v || 'Description is required']"
            class="mb-3"
          ></v-textarea>
        </v-form>
        
        <!-- Блок с кнопкой загрузки картинки -->
        <v-row>
          <v-col cols="8">
            <v-btn class="mt-3" color="warning">
              Upload
              <v-icon right dark>mdi-cloud-upload</v-icon>
            </v-btn>
          </v-col>
        </v-row>

        <!-- Блок с превью картинки -->
        <v-row>
          <v-col cols="8">
            <img
              src="https://geekcity.ru/wp-content/uploads/2026/03/Scream7-Review.png"
              height="150"
              class="mt-3"
            />
          </v-col>
        </v-row>

        <!-- Блок с переключателем -->
        <v-row>
          <v-col cols="8">
            <v-switch v-model="promo" label="Ad to Promo?"></v-switch>
          </v-col>
        </v-row>

        <!-- Блок с кнопкой создания объявления -->
        <v-row>
          <v-col cols="8">
            <v-spacer></v-spacer>
            <v-btn
              color="success"
              @click="createAd"
              :loading="loading"
              :disabled="!valid || loading"
            >
              Create Ad
            </v-btn>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      valid: false,
      title: '',
      description: '',
      promo: false,
      loading: false,
    };
  },
  methods: {
	createAd() {
      if (this.$refs.form.validate()) {
        const ad = {
          title: this.title,
          desc: this.description,
          promo: this.promo,
          src: "https://cdn.vuetifyjs.com/images/cards/cooking.png"
        };
        console.log(ad);
      }
    }
    
  }
};
</script>
