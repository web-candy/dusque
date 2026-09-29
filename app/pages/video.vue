<script setup>
const pageMeta = {
  robots: "all",
  title: "Video Archive",
  canonical: "video",
  description:
    "dusque - bpm tv show 90s, SF control inteviewed on BPM - Channel 4",
  keywords:
    "bpm tv show 90s, Channel 4, dance, trance, deadcore, bpm episode 44, video, youtube, hmw, fuel, live, mirrorball",
};
const video = ref([
  {
    name: "SF control - BPM Channel 4",
    poster: "bpm.jpg",
    src: "sf-control-bpm-interview",
    text: "BPM  - (music &copy; 1993 sf-control)",
  },
  {
    name: "Dusque @ PavLive, Harpenden ",
    poster: "pavlive-1.jpg",
    src: "Dusque-Dusque-at-PavLive-2009",
    text: "Pav Live (dusque &copy; 2009)",
  },
  {
    name: "MirrorBall @ PavLive ",
    poster: "pavlive-5.jpg",
    src: "MirrorBall-Dusque-at-PavLive",
    text: "(dusque &copy; 2009)",
  },
  {
    name: "Fuel  @ PavLive, Harpenden ",
    poster: "pavlive-3.jpg",
    src: "Fuel-Dusque-at-PavLive",
    text: "(dusque &copy; 2009)",
  },
  {
    name: "1968 @ PavLive, Harpenden ",
    poster: "pavlive-4.jpg",
    src: "1968-Dusque-at-PavLive",
    text: "(dusque &copy; 2009)",
  },
  {
    name: "HMW  @ PavLive, Harpenden ",
    poster: "pavlive-2.jpg",
    src: "HMW-Dusque-at-PavLive",
    text: "(dusque &copy; 2009)",
  },
]);
</script>
<template>
  <PageLayout :pageMeta="pageMeta">
    <template v-slot:pageMid>
      <div
        class="relative mx-auto w-full items-center justify-between bg-neutral-900 h-screen"
        ref="top"
      >
        <div class="w-full relative">
          <h1 class="py-11 text-center font-display text-5xl text-dusque-red">
            Videos
          </h1>

          <!-- vid row -->
          <div class="">
            <div class="relative mx-auto mb-8 float-left lg:w-1/2 w-full 2xl:w-1/3">
              <div class="text-neutral-100 lg:mx-1 2xl:mx-1">
                <h5 class="text-center font-display sm:text-2xl md:text-lg">
                  Sinner
                </h5>
                <iframe
                  class="w-full sm:h-55 h-auto mx-auto"
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/hjb3vzEzniI?si=WOrrC0XHpu1ngGJ8"
                  title="YouTube video player"
                  frameborder="0"
                  allow="
                    accelerometer;
                    autoplay;
                    clipboard-write;
                    encrypted-media;
                    gyroscope;
                    picture-in-picture;
                    web-share;
                  "
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe>
                <div class="text-sm text-dusque-yellow h-8">
                  <p class="px-2 py-1">
                    Sinner - up-to-date-version of 2004 original track from
                    Dusque - PRS Tunecode 4883812C.
                  </p>
                </div>
              </div>
            </div>
       
            <div class="relative mx-auto mb-8 float-left lg:w-1/2  w-full 2xl:w-1/3">
              <div class="text-neutral-100 lg:mx-1 2xl:mx-1">
                <h5 class="text-center font-display sm:text-2xl md:text-lg">
                  The Man
                </h5>
                <iframe
                  class="w-full sm:h-55 h-auto mx-auto"
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/drXFugBopR0?si=1GxY6qHb5HJB7J9b"
                  title="YouTube video player"
                  frameborder="0"
                  allow="
                    accelerometer;
                    autoplay;
                    clipboard-write;
                    encrypted-media;
                    gyroscope;
                    picture-in-picture;
                    web-share;
                  "
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe>
                <div class="text-sm text-dusque-yellow h-8">
                  <p class="px-2 py-1">(sf-control &copy; 1988 )</p>
                </div>
              </div>
            </div>
            <div class="relative mx-auto mb-8 float-left lg:w-1/2  w-full 2xl:w-1/3 ">
              <div class="text-neutral-100 lg:mx-1 2xl:mx-1 invisible">
                <h5 class="text-center font-display sm:text-2xl md:text-lg">
                  the man
                </h5>
                <iframe
                  class="w-full sm:h-55 h-auto mx-auto"
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/drXFugBopR0?si=1GxY6qHb5HJB7J9b"
                  title="YouTube video player"
                  frameborder="0"
                  allow="
                    accelerometer;
                    autoplay;
                    clipboard-write;
                    encrypted-media;
                    gyroscope;
                    picture-in-picture;
                    web-share;
                  "
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe>
                <div class="text-sm text-dusque-yellow h-8">
                  <p class="px-2 py-1">(sf-control &copy; 1988 )</p>
                </div>
              </div>
            </div>
            </div>
         <div class="text-center text-neutral-500">- the videos above have been recorded 'live' -</div>
        </div>
        <div
          class="relative mx-auto w-full items-center justify-between bg-neutral-900"
        >
          <h2
            class="py-11 text-center font-display text-3xl text-dusque-yellow"
          >
            Video Archive
          </h2>
          <div
            class="mx-auto mb-8 lg:float-left lg:w-1/2 2xl:w-1/3"
            v-for="vid in video"
            :key="vid.id"
          >
            <div class="bg-neutral-900 text-neutral-100 lg:mx-1 2xl:mx-1">
              <h5 class="text-center font-display sm:text-2xl md:text-lg">
                {{ vid.name }}
              </h5>
              <video
                class="mx-auto w-full items-center"
                controls
                :poster="'../dusqueData/img/poster/' + vid.poster"
              >
                <source
                  :src="
                    '../dusqueData/audio-video/video-webm/' + vid.src + '.webm'
                  "
                  type="video/webm "
                />
                <source
                  :src="
                    '../dusqueData/audio-video/video-mp4/' + vid.src + '.mp4'
                  "
                  type="video/mp4"
                />
                <source :src="vid.src" />
              </video>
              <div class="text-sm text-dusque-yellow">
                <p class="px-2 py-1" v-html="vid.text"></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </PageLayout>
</template>
