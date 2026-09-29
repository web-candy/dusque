<template>
  <div class="fixed bottom-0 z-20 w-full">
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
    <div
      class="mx-auto sm:w-100 w-93 items-center bg-neutral-900/70 h-auto px-2 py-2 sm:rounded-full mb-4"
    >
      <ul class="relative flex items-center sm:space-x-2.5 space-x-1">
        <li>
          <NuxtLink
            class="inline-block h-14 w-14 rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red px-2 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
            to="/"
            name="welcome"
            title="welcome"
          >
            <font-awesome
              icon="fa-house"
              class="relative top-2.5 mx-auto w-full items-center text-3xl text-dusque-yellow"
            />
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            class="inline-block h-14 w-14 rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red px-2 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
            to="/video/"
            name="video"
            title="video"
          >
            <font-awesome
              icon="fa-video"
              class="relative top-2.5 mx-auto w-full items-center text-3xl text-dusque-yellow"
            />
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            class="inline-block h-14 w-14 rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red px-2 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
            to="/track-star/"
            name="tracks"
            title="tracks"
          >
            <font-awesome
              icon="fa-music"
              class="relative top-2.5 mx-auto w-full items-center text-3xl text-dusque-yellow"
            />
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            class="inline-block h-14 w-14 rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red px-2 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
            to="/gear/"
            name="gear"
            title="gear"
          >
            <font-awesome
              icon="fa-sliders"
              class="relative top-2.5 mx-auto w-full items-center text-3xl text-dusque-yellow"
            />
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            class="inline-block h-14 w-14 rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red px-2 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
            to="/faq/"
            name="faq"
            title="faq"
          >
            <font-awesome
              icon="fa-circle-question"
              class="relative top-2.5 mx-auto w-full items-center text-3xl text-dusque-yellow"
            />
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            class="inline-block h-14 w-14 rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red px-2 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
            to="/contact-us/"
            name="contact"
            title="contact"
          >
            <font-awesome
              icon="fa-envelope"
              class="relative top-2.5 mx-auto w-full items-center text-3xl text-dusque-yellow"
            />
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>
<script>
export default {
  name: "MainHeader",
  data() {
    return {};
  },

  methods: {},
};
</script>
