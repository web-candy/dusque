<template>
  <section
    @click.right.prevent=""
    class="h-screen w-full overflow-hidden animate-bg-color-swap"
  >
    <img
      src="./assets/images/sf.svg"
      class="relative mx-auto h-[calc(100vh-88px)] w-auto -rotate-6 sm:left-48"
      width="460"
      height="944"
      alt="space ship"
      title="space ship"
    />
    <h1
      class="absolute left-1/4 top-36 z-10 origin-center rotate-6 text-lime-600 text-9xl pb-14 font-display"
    >
      404
    </h1>
    <NuxtLink
      to="/"
      class="bg-black border-2 border-alien-orange w-min px-6 py-2 left-1/4 relative cursor-pointer -top-1/3 rounded-full text-alien-orange text-center text-3xl"
      >press</NuxtLink
    >
    <p
      class="absolute bottom-48 w-full px-2 text-center text-2xl text-lime-500"
    >
      one of our pages is missing (maybe taken by aliens)
    </p>
  </section>
</template>
