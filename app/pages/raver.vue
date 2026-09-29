<script setup>
const pageMeta = {
  robots: "all",
  title: "Exodus Rave Archive",
  canonical: "raver",
  description: "Images of Exodus rave 1997",
  keywords: "rave, Exodus Rave, 1997, clophill, sandpit, Luton, 1999",
};
const welcome = ref([
  {
    name: "Exodus Rave - Clophill Sandpit '97",
    url: "/",
    src: "rave-21.jpg",
    alt: "view from edge of pit",
    text: "view from edge of pit"
  },
  {
    name: "",
    url: "/",
    src: "rave-03.jpg",
    alt: "1",
    text: "1"
  },
  {
    name: "",
    url: "/",
    src: "rave-06.jpg",
    alt: "2",
    text: "2"
  },
  {
    name: "",
    url: "/",
    src: "rave-18.jpg",
    alt: "3",
    text: "3"
  },
  {
    name: "",
    url: "/",
    src: "rave-16.jpg",
    alt: "4",
    text: "4"
  },
  {
    name: "",
    url: "/",
    src: "rave-17.jpg",
    alt: "5",
    text: "5"
  },
  {
    name: "",
    url: "/",
    src: "rave-12.jpg",
    alt: "6",
    text: "6"
  },
  {
    name: "",
    url: "/",
    src: "rave-19.jpg",
    alt: "7",
    text: "7"
  },
  {
    name: "Exodus - Luton '99",
    url: "/",
    src: "rave-09.jpg",
    alt: "1",
    text: "1"
  },
  {
    name: "",
    url: "/",
    src: "rave-10.jpg",
    alt: "2",
    text: "2"
  },
  {
    name: "",
    url: "/",
    src: "rave-11.jpg",
    alt: "3",
    text: "3"
  },
  {
    name: "",
    url: "/",
    src: "rave-13.jpg",
    alt: "4",
    text: "4"
  },
  {
    name: "",
    url: "/",
    src: "rave-15.jpg",
    alt: "5",
    text: "5"
  },
  {
    name: "",
    url: "/",
    src: "rave-20.jpg",
    alt: "6",
    text: "6"
  },
  {
    name: "",
    url: "/",
    src: "rave-22.jpg",
    alt: "7",
    text: "7"
  },
  {
    name: "",
    url: "/",
    src: "rave-25.jpg",
    alt: "8",
    text: "8"
  },
  {
    name: "",
    url: "/",
    src: "rave-23.jpg",
    alt: "9",
    text: "9"
  },
  {
    name: "",
    url: "/",
    src: "rave-02.jpg",
    alt: "10",
    text: "10"
  },
  {
    name: "",
    url: "/",
    src: "rave-27.jpg",
    alt: "11",
    text: "11"
  },
  {
    name: "",
    url: "/",
    src: "rave-05.jpg",
    alt: "12",
    text: "12"
  },
]);
</script>
<template>
  <PageLayout :pageMeta="pageMeta">
    <template v-slot:pageMid>
      <div class="mx-auto w-full items-center justify-between" ref="top">
        <div>
          <h1 class="font-display text-5xl text-dusque-red text-center py-11">
            Exodus Raves
          </h1>
          <div>
            <div v-for="pic in welcome" :key="pic.id">
              <h2 class="font-display sm:text-3xl text-xl px-2 text-center">
                {{ pic.name }}
              </h2>
              <div
                class="bg-neutral-900 text-neutral-100 text-xl mb-4 sm:w-1/2 w-full float-left"
              >
                <a :href="pic.url">
                  <NuxtImg
                    class="float-left w-full px-2"
                    :src="'/dusqueData/rave/' + pic.src"
                    :alt="pic.alt"
                    :title="pic.alt"
                    width="870"
                    height="377"
                    loading="lazy"
                  />
                </a>
                <p class="pb-6 pt-1 px-2">{{ pic.text }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </PageLayout>
</template>
