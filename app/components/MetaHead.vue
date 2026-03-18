<script setup>
import { useHead } from "#imports";

const props = defineProps({
  title: {
    type: String,
    default: "Dusque - oldskool future music",
  },
  cannon: {
    type: String,
    default: "",
  },
  desc: {
    type: String,
    default:
      "Dusque an original band playing dance music from trance and rave to house with a techno funk edge..its dancey and got samples in it.",
  },
  keywords: {
    type: String,
    default:
      "Roland Alderson, Lynda Alderson, Derek Vann, James Crockett, Dave Dorrell, Brenda Tuohy, sf control, bpm tv show 90s, techno, funk Dusque, sf control, festival, exodus, channel 4, the roadmender, the rock garden, the wheatsheaf, dunstable",
  },
  robots: {
    type: String,
    default: "index, follow",
  },
});

useHead({
  title: props.title,
  meta: [
    { name: "description", content: props.desc },
    { name: "keywords", content: props.keywords },
    { name: "robots", content: props.robots },
    { rel: "canonical", href: "https://dusque.net/" + props.cannon },
    { property: "og:title", content: props.title },
    { property: "og:description", content: props.desc },
    { property: "og:url", content: "https://dusque.net/" + props.cannon },
  ],
});
</script>
<template>
  <div></div>
</template>