<script setup>
import { useSlots } from "vue";

import { useHead } from "#imports";
import MainHeader from "../components/MainHeader.vue";
import { useSiteName } from "@/stores/SiteName.js";
const SiteName = useSiteName(); // This will allow access to the store

const slots = useSlots();

const props = defineProps({
  pageMeta: {
    type: Object,
    required: true },
  },
);

useHead({
  title: props.pageMeta.title,
  meta: [
    { name: "description", content: props.pageMeta.description },
    { name: "keywords", content: props.pageMeta.keywords },
    { name: "robots", content: props.pageMeta.robots },
    { property: "og:title", content: props.pageMeta.title },
    { property: "og:description", content: props.pageMeta.description },
    {
      property: "og:url",
      content: SiteName.sitename + props.pageMeta.canonical + '/',
    },
  ],

  link: [
    {
      rel: "canonical",
      href: SiteName.sitename + props.pageMeta.canonical + '/',
    },
  ],
});
</script>

<template>
  <main>
    <section
    
      class="sm:top-20 top-12 pb-20  relative mx-auto w-full items-center justify-between"
    >
      <article
        v-if="useSlots().pageMid"
        class="flex flex-col-reverse items-center justify-center xl:flex-row"
      >
        <!--mid-->
        <div class="w-full px-4 sm:w-2/3">
          <slot name="pageMid"></slot>
        </div>
      </article>

      <article
        v-else
        class="flex flex-col-reverse justify-center gap-8 xl:flex-row sm:px-32 mx-auto"
      >
        <div v-if="useSlots().pageLeft" class="w-full px-4 xl:w-2/6">
          <!-- left -->
          <slot name="pageLeft"></slot>
        </div>
        <div v-if="useSlots().pageRight" class="w-full px-4 xl:w-3/6">
          <!-- right -->
          <slot name="pageRight"></slot>
        </div>
      </article>
    </section>
  <MainHeader></MainHeader>
  </main>
</template>
