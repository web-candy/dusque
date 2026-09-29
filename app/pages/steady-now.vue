<script setup>
import TurnTable from "../components/TurnTable.vue";
const pageMeta = {
  robots: "all",
  track: 22,
  title: "Steady Now",
  img: "track-23.png",
  audio: "steady-now",
  copy: "Dusque 1996",
  tunecode: "--------",
  description:
    "a focused, rhythmic s s s steady now sample, clipped textures, and a patient, forward-driving momentum.",
  keywords:
    "Steady Now, Dusque, rhythmic sketch, steady pulse, electronic music, archival track, track archive, cuesheet, film score influence",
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
          Steady Now
        </h1>
      </div>

      <div class="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
        <p class="text-base leading-relaxed text-neutral-200 sm:text-lg">
          Steady Now is a focused, rhythmic cut built on a patient drive and
          clipped, layered textures. It keeps its momentum grounded and precise,
          letting the pulse do the work while the details stay sharp and
          compact.
        </p>

        <div class="rounded border border-neutral-700 bg-neutral-900/80 p-4">
          <p
            class="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-dusque-yellow"
          >
            Quick facts
          </p>
          <ul class="space-y-2 text-sm text-neutral-200">
            <li><strong class="text-white">Year:</strong> 1996</li>
            <li>
              <strong class="text-white">Mood:</strong> focused, patient,
              rhythmic
            </li>
            <li>
              <strong class="text-white">Key elements:</strong> pulse, clipped
              textures, drive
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
              What is Steady Now?
            </h2>
            <p class="text-neutral-200">
              It’s a rhythm-focused piece that relies on a patient pulse and
              clipped, layered textures to build forward motion without excess.
            </p>
          </div>

          <div>
            <h2 class="mb-1 font-display text-2xl text-dusque-red">
              What mood does it carry?
            </h2>
            <p class="text-neutral-200">
              The track feels controlled and grounded, with a calm precision
              that gives the rhythm a steady, confident stride.
            </p>
          </div>

          <div>
            <h2 class="mb-1 font-display text-2xl text-dusque-red">
              Where does it fit in the catalog?
            </h2>
            <p class="text-neutral-200">
              Steady Now sits in the more measured, rhythm-first edge of the
              archive, where clarity and momentum remain the focus.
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
