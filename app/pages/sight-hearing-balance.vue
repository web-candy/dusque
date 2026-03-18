<script setup>
import MetaHead from "../components/MetaHead.vue";
import TurnTable from "../components/TurnTable.vue";
const product = ref({
  robots: "all",
  track: 9,
  title: "sight hearing balance",
  img: "track-18.jpg",
  audio: "sight-hearing-balance",
  copy: "Dusque 2010",
  tunecode: "141111KN",
  desc: "Dusque tunes - features: distorted jangly guitar sample, downbeat, vox pads",
  keywords:
    "sight, hearing, balance, tracks, PRS tunecode, cuesheet, film, online music, growling pads and spiky loops",
});
</script>
<template>
  <MetaHead
    :title="product.title"
    :cannon="product.audio"
    :desc="product.desc"
    :keywords="product.keywords"
    :robots="product.robots"
  />
  <div>
    <turn-table :select="product.track"></turn-table>
    <div class="w-auto right-0 absolute bottom-0 sm:block hidden">
      <a
        href="https://dashboard.simpleanalytics.com/dusque.net?utm_source=dusque.net&utm_content=badge"
        title="simple analytics"
        referrerpolicy="origin"
        target="_blank"
        alt="simple analytics"
        class="sm:h-auto h-8 w-auto float-right bg-neutral-800"
        ><picture
          ><source
            srcset="
              https://simpleanalyticsbadges.com/dusque.net?mode=dark&logo=ff3300&text=9CA3AF&background=262626
            "
            media="(prefers-color-scheme: dark)" />
          <img
            src="https://simpleanalyticsbadges.com/dusque.net?mode=light"
            loading="lazy"
            width="210"
            height="50"
            referrerpolicy="no-referrer"
            crossorigin="anonymous"
            alt="simple analytics" /></picture
      ></a>
    </div>
  </div>
</template>

