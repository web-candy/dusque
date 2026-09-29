<script setup>
import TurnTable from "../components/TurnTable.vue";
const pageMeta = {
  robots: "all",
  track: 16,
  title: "Dub Plate",
  img: "track-19.jpg",
  audio: "dub-plate",
  copy: "Dusque 2010",
  tunecode: "141112BU",
  description:
    "a deep, dub-inspired backbeat groove with spacious echoes, rolling low-end, and a slow-burn sense of motion.",
  keywords:
    "Dub Plate, Dusque, PRS tunecode, dub, backbeat groove, electronic music, echo textures, rolling bass, track archive, cuesheet, film score atmosphere",
};
</script>
<template>
  <div>
    <turn-table :pageMeta="pageMeta"></turn-table>

    <header class="mx-auto max-w-5xl px-4 pt-50 text-neutral-100">
      <div class="mb-6 border-b border-dusque-red/60 pb-4">
        <p
          class="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-dusque-yellow"
        >
          Track summary
        </p>
        <h1 class="font-display text-4xl text-dusque-red sm:text-5xl">
          Dub Plate
        </h1>
      </div>

      <div class="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
        <p class="text-base leading-relaxed text-neutral-200 sm:text-lg">
          Dub Plate is a deep, dub-inspired backbeat groove with spacious
          echoes, rolling low-end, and a slow-burn sense of motion. It feels
          open and atmospheric, with a patient weight that keeps it moving
          forward.
        </p>

        <div class="rounded border border-neutral-700 bg-neutral-900/80 p-4">
          <p
            class="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-dusque-yellow"
          >
            Quick facts
          </p>
          <ul class="space-y-2 text-sm text-neutral-200">
            <li><strong class="text-white">Year:</strong> 2010</li>
            <li>
              <strong class="text-white">Mood:</strong> spacious, dubby, rolling
            </li>
            <li>
              <strong class="text-white">Key elements:</strong> dub, echo,
              backbeat
            </li>
          </ul>
        </div>
      </div>

      <div
        class="mt-8 rounded border border-neutral-700 bg-neutral-900/70 p-4 sm:p-6"
      >
        <p
          class="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-dusque-yellow"
        >
          FAQ
        </p>

        <div class="space-y-4">
          <div>
            <h2 class="mb-1 font-display text-2xl text-dusque-red">
              What is Dub Plate?
            </h2>
            <p class="text-neutral-200">
              It’s a deep dub-oriented groove built around a patient backbeat,
              rolling low-end, and atmospheric delay textures.
            </p>
          </div>

          <div>
            <h2 class="mb-1 font-display text-2xl text-dusque-red">
              What mood does it carry?
            </h2>
            <p class="text-neutral-200">
              The track feels expansive and hypnotic, with enough movement to
              keep it alive while leaving lots of air around the rhythm.
            </p>
          </div>

          <div>
            <h2 class="mb-1 font-display text-2xl text-dusque-red">
              Where does it fit in the catalog?
            </h2>
            <p class="text-neutral-200">
              Dub Plate sits in the more spacious, dub-leaning side of the
              archive, where mood and echo carry as much weight as the beat.
            </p>
          </div>
        </div>
      </div>
    </header>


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
