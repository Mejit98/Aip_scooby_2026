<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" lg="6">
        <h1 class="text--secondary mb-3 mt-3">My ads</h1>
        <v-card v-for="ad in ads" :key="ad.id" class="mb-3" max-width="1000">
          <v-row>
            <v-col xs="4">
              <v-img :src="ad.src" height="175px" cover></v-img>
            </v-col>
            <v-col xs="8">
              <h2 class="text--primary">{{ ad.title }}</h2>
              <p style="height: 85px; overflow: hidden; text-overflow: ellipsis;">{{ ad.desc }}</p>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="primary" variant="text" :to="'/ad/' + ad.id">Open</v-btn>
              </v-card-actions>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      ads: [
        {
          id: "1",
          title: "Объявление 1",
          desc: "Описание объявления 1",
          promo: true,
          src: "https://cdn.vuetifyjs.com/images/carousel/squirrel.jpg"
        },
        {
          id: "2",
          title: "Объявление 2",
          desc: "Описание объявления 2",
          promo: false,
          src: "https://cdn.vuetifyjs.com/images/carousel/sky.jpg"
        }
      ]
    };
  }
};
</script>

<style scoped>
</style>
