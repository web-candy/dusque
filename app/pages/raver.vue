<script setup>
import MetaHead from "../components/MetaHead.vue";
const product = ref({
  robots: "all",
  title: "Exodus Rave",
  cannon: "raver",
  desc: "Images of Exodus rave 1997",
  keywords: "rave, Exodus Rave, 1997, clophill, sandpit, Luton, 1999",
});
const welcome = ref([
  {
    name: "Exodus Rave - Clophill Sandpit '97",
    url: "/",
    src: "rave-03.jpg",
    alt: "",
    text: "1",
  },
  {
    name: "",
    url: "/",
    src: "rave-06.jpg",
    alt: "",
    text: "2",
  },
  {
    name: "",
    url: "/",
    src: "rave-18.jpg",
    alt: "",
    text: "3",
  },
  {
    name: "",
    url: "/",
    src: "rave-16.jpg",
    alt: "",
    text: "4",
  },
  {
    name: "",
    url: "/",
    src: "rave-17.jpg",
    alt: "",
    text: "5",
  },
  {
    name: "",
    url: "/",
    src: "rave-12.jpg",
    alt: "",
    text: "6",
  },
  {
    name: "",
    url: "/",
    src: "rave-21.jpg",
    alt: "",
    text: "7",
  },
  {
    name: "",
    url: "/",
    src: "rave-19.jpg",
    alt: "",
    text: "8",
  },
  {
    name: "Exodus - Luton '99",
    url: "/",
    src: "rave-09.jpg",
    alt: "",
    text: "1",
  },
  {
    name: "",
    url: "/",
    src: "rave-10.jpg",
    alt: "",
    text: "2",
  },
  {
    name: "",
    url: "/",
    src: "rave-11.jpg",
    alt: "",
    text: "3",
  },
  {
    name: "",
    url: "/",
    src: "rave-13.jpg",
    alt: "",
    text: "4",
  },
  {
    name: "",
    url: "/",
    src: "rave-15.jpg",
    alt: "",
    text: "5",
  },
  {
    name: "",
    url: "/",
    src: "rave-20.jpg",
    alt: "",
    text: "6",
  },
  {
    name: "",
    url: "/",
    src: "rave-22.jpg",
    alt: "",
    text: "7",
  },
  {
    name: "",
    url: "/",
    src: "rave-25.jpg",
    alt: "",
    text: "8",
  },
  {
    name: "",
    url: "/",
    src: "rave-23.jpg",
    alt: "",
    text: "9",
  },
  {
    name: "",
    url: "/",
    src: "rave-02.jpg",
    alt: "",
    text: "10",
  },
  {
    name: "",
    url: "/",
    src: "rave-27.jpg",
    alt: "",
    text: "11",
  },
  {
    name: "",
    url: "/",
    src: "rave-05.jpg",
    alt: "",
    text: "12",
  },
]);
</script>
<template>
  <header>
    <main-header></main-header>
  </header>
  <MetaHead
    :title="product.title"
    :cannon="product.cannon"
    :desc="product.desc"
    :keywords="product.keywords"
    :robots="product.robots"
  />
  <div
    class="mx-auto w-full items-center justify-between xl:w-3/6 pt-3"
    ref="top"
  >
    <div>
      <div class="pic">
        <h2 class="font-display text-2xl text-dusque-red text-center py-11">
          Exodus Raves
        </h2>
      </div>
      <div v-for="(pic, index) in welcome" :key="index">
        <div class="bg-neutral-900 text-neutral-100 text-xl mb-4">
          <h2 class="px-2">{{ pic.name }}</h2>
          <router-link :to="pic.url" :title="pic.text">
            <NuxtImg
              :src="'/dusqueData/rave/' + pic.src"
              :alt="pic.alt"
              :title="pic.alt"
              width="870"
              height="377"
              loading="lazy"
            />
          </router-link>
          <p class="px-2">{{ pic.text }}</p>
        </div>
        <div v-if="pic.news" class="pic news">
          <p v-for="(report, index) in pic.news" :key="index">
            {{ report.para }}
          </p>
          <p>{{ pic.small }}</p>
        </div>
      </div>
      <div class="pic">
        <p>
          <br />
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Raver",

  data: function () {
    return {
      product: {
        robots: "all",
        title: "Exodus Rave",
        cannon: "raver",
        desc: "Images of Exodus rave 1997",
        keywords: "rave, Exodus Rave, 1997, clophill, sandpit, Luton, 1999",
      },
      welcome: [
        {
          name: "Exodus Rave - Clophill Sandpit '97",
          url: "/",
          src: "rave-03.jpg",
          alt: "",
          text: "1",
        },
        {
          name: "",
          url: "/",
          src: "rave-06.jpg",
          alt: "",
          text: "2",
        },
        {
          name: "",
          url: "/",
          src: "rave-18.jpg",
          alt: "",
          text: "3",
        },
        {
          name: "",
          url: "/",
          src: "rave-16.jpg",
          alt: "",
          text: "4",
        },
        {
          name: "",
          url: "/",
          src: "rave-17.jpg",
          alt: "",
          text: "5",
        },
        {
          name: "",
          url: "/",
          src: "rave-12.jpg",
          alt: "",
          text: "6",
        },
        {
          name: "",
          url: "/",
          src: "rave-21.jpg",
          alt: "",
          text: "7",
        },
        {
          name: "",
          url: "/",
          src: "rave-19.jpg",
          alt: "",
          text: "8",
        },
        {
          name: "Exodus - Luton '99",
          url: "/",
          src: "rave-09.jpg",
          alt: "",
          text: "1",
        },
        {
          name: "",
          url: "/",
          src: "rave-10.jpg",
          alt: "",
          text: "2",
        },
        {
          name: "",
          url: "/",
          src: "rave-11.jpg",
          alt: "",
          text: "3",
        },
        {
          name: "",
          url: "/",
          src: "rave-13.jpg",
          alt: "",
          text: "4",
        },
        {
          name: "",
          url: "/",
          src: "rave-15.jpg",
          alt: "",
          text: "5",
        },
        {
          name: "",
          url: "/",
          src: "rave-20.jpg",
          alt: "",
          text: "6",
        },
        {
          name: "",
          url: "/",
          src: "rave-22.jpg",
          alt: "",
          text: "7",
        },
        {
          name: "",
          url: "/",
          src: "rave-25.jpg",
          alt: "",
          text: "8",
        },
        {
          name: "",
          url: "/",
          src: "rave-23.jpg",
          alt: "",
          text: "9",
        },
        {
          name: "",
          url: "/",
          src: "rave-02.jpg",
          alt: "",
          text: "10",
        },
        {
          name: "",
          url: "/",
          src: "rave-27.jpg",
          alt: "",
          text: "11",
        },
        {
          name: "",
          url: "/",
          src: "rave-05.jpg",
          alt: "",
          text: "12",
        },
      ],
    };
  },
  mounted() {
    // this goes to the bulletin table part of the page
    var element = this.$refs["top"];
    var top = element.offsetTop - 60;
    window.scrollTo(0, top);
  },
};
</script>

<style>
.detail {
  padding: 0 15px;
}
</style>
