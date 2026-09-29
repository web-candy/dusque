<script setup>
import TurnTable from "../components/TurnTable.vue";
const pageMeta = {
  robots: "all",
  track: 17,
  title: "Funky Brass",
  img: "track-4.jpg",
  audio: "funky-brass",
  copy: "Dusque 2010",
  tunecode: "141112CN",
  description:
    "a brass-led, city-slick groove with swagger, bounce, and a bright urban energy.",
  keywords:
    "Funky Brass, Dusque, PRS tunecode, brass riffs, urban groove, electronic funk, track archive, cuesheet, film score influence",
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
        <h1 class="font-display text-4xl text-dusque-red sm:text-5xl">
          Funky Brass
        </h1>
      </div>

      <div class="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
        <p class="text-base leading-relaxed text-neutral-200 sm:text-lg">
          Funky Brass is a brass-led, city-slick groove with swagger, bounce,
          and a bright urban energy. It feels playful and confident, with enough
          lift to keep the rhythm moving while still sounding sharp and
          distinctive.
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
              <strong class="text-white">Mood:</strong> playful, slick, urban
            </li>
            <li>
              <strong class="text-white">Key elements:</strong> brass, bounce,
              groove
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
              What is Funky Brass?
            </h2>
            <p class="text-neutral-200">
              It’s a lively electronic track driven by punchy brass riffs and an
              easy, confident groove that feels distinctly urban.
            </p>
          </div>

          <div>
            <h2 class="mb-1 font-display text-2xl text-dusque-red">
              What mood does it carry?
            </h2>
            <p class="text-neutral-200">
              The piece feels upbeat and stylish, with a bounce that keeps it
              light yet rhythmically precise.
            </p>
          </div>

          <div>
            <h2 class="mb-1 font-display text-2xl text-dusque-red">
              Where does it fit in the catalog?
            </h2>
            <p class="text-neutral-200">
              Funky Brass sits in the more playful, brass-led side of the
              archive, where groove and character lead the way.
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
