<script setup>
import TurnTable from "../components/TurnTable.vue";
const pageMeta = {
  robots: "all",
  track: 3,
  title: "Ghost",
  img: "track-12.jpg",
  audio: "ghost",
  copy: "Dusque 2010",
  tunecode: "4929600P",
  description:
    "a sparse, atmospheric trance piece with open air, a haunting vocal presence, and an expansive electro soundstage.",
  keywords:
    "Ghost, Dusque, PRS tunecode, trance, atmospheric music, haunting vocal, electro soundstage, airy textures, track archive, cuesheet, film score influence",
};
</script>
<template>
  <div>
    <turn-table :pageMeta="pageMeta"></turn-table>

    <header class="mx-auto max-w-5xl px-4 sm:pb-6 pb-30 pt-10 text-neutral-100">
      <div class="mb-6 border-b border-dusque-red/60 pb-4">
        <p
          class="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-dusque-yellow"
        >
          Track summary
        </p>
        <h1 class="font-display text-4xl text-dusque-red sm:text-5xl">Ghost</h1>
      </div>

      <div class="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
        <p class="text-base leading-relaxed text-neutral-200 sm:text-lg">
          Ghost is a sparse, atmospheric trance piece with open air, a haunting
          vocal presence, and an expansive electronic soundstage. It feels
          weightless and immersive, slowly unfolding with a sense of distance
          and longing.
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
              <strong class="text-white">Mood:</strong> airy, hypnotic, haunting
            </li>
            <li>
              <strong class="text-white">Key elements:</strong> trance, vocal,
              atmosphere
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
              What is Ghost?
            </h2>
            <p class="text-neutral-200">
              It's an airy trance-inspired cut shaped by space, echo, and a
              haunting vocal presence that stretches across the mix.
            </p>
          </div>

          <div>
            <h2 class="mb-1 font-display text-2xl text-dusque-red">
              What mood does it carry?
            </h2>
            <p class="text-neutral-200">
              The track feels distant and meditative, with a soft pull that
              gives it a ghostly sense of movement without pushing too hard.
            </p>
          </div>

          <div>
            <h2 class="mb-1 font-display text-2xl text-dusque-red">
              Where does it fit in the catalog?
            </h2>
            <p class="text-neutral-200">
              Ghost sits in the more atmospheric side of the archive, where
              texture and mood take priority over a heavier rhythm section.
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
