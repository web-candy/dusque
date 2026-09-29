<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRouter } from "vue-router";
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useSiteName } from "@/stores/SiteName.js";
const SiteName = useSiteName(); // This will allow access to the store

const props = defineProps({
  pageMeta: {
    type: Object,
    required: true,
  },
});

useHead({
  title: "Listen to " + props.pageMeta.title + " - Auto Jukebox",
  meta: [
    { name: "description", content: props.pageMeta.description },
    { name: "keywords", content: props.pageMeta.keywords },
    { name: "robots", content: props.pageMeta.robots },
    { property: "og:title", content: props.pageMeta.title },
    { property: "og:description", content: props.pageMeta.description },
    {
      property: "og:url",
      content: SiteName.sitename + props.pageMeta.audio + "/",
    },
  ],

  link: [
    {
      rel: "canonical",
      href: SiteName.sitename + props.pageMeta.audio + "/",
    },
  ],
});
gsap.registerPlugin(MotionPathPlugin);

const router = useRouter();

const total = 22;
const loc = "/dusqueData/audio-video/tracks/";

const tracks = reactive([
  {
    name: "crystal encryption",
    img: "track-16.svg",
    audio: "crystal-encryption",
    text: "rhythmic pads, break beats and high choral vocals",
    copy: "Dusque 2004",
    tunecode: "4464189L",
  },
  {
    name: "db",
    img: "track-10.jpg",
    audio: "db",
    text: "drum and bass, distorted bass sound",
    copy: "Dusque 2004",
    tunecode: "4464188K",
  },
  {
    name: "desire",
    img: "track-11.svg",
    audio: "desire",
    text: "trance, high choral vox, sample R&B lead vocals, two step",
    copy: "Dusque 2004",
    tunecode: "4883811A",
  },
  {
    name: "ghost",
    img: "track-12.jpg",
    audio: "ghost",
    text: "trance, air, haunting vocal, electro soundstage",
    copy: "Dusque 2010",
    tunecode: "4929600P",
  },
  {
    name: "one race",
    img: "track-14.svg",
    audio: "one-race",
    text: "drum & bass, rhythm guitar sample",
    copy: "Dusque 2004",
    tunecode: "4464187J",
  },
  {
    name: "sinner",
    img: "track-17.svg",
    audio: "sinner",
    text: "break beat, sleasy, jazz, piano, spy movie",
    copy: "Dusque 2004",
    tunecode: "4883812C",
  },
  {
    name: "propa",
    img: "track-13.jpg",
    audio: "propa",
    text: "distorted electro guitar sample, filtered bass, brass break",
    copy: "Dusque 2004",
    tunecode: "4464190N",
  },
  {
    name: "smooth as",
    img: "track-1.jpg",
    audio: "smooth-as",
    text: "filtered brass samples, car chase tension",
    copy: "Dusque 2004",
    tunecode: "4883813E",
  },
  {
    name: "cobra",
    img: "track-15.svg",
    audio: "cobra",
    text: "distorted jangly guitar sample, downbeat, vox pads",
    copy: "Dusque 2010",
    tunecode: "140034CT",
  },
  {
    name: "sight hearing balance",
    img: "track-18.jpg",
    audio: "sight-hearing-balance",
    text: "growling pads and spiky loops",
    copy: "Dusque 2010",
    tunecode: "141111KN",
  },
  {
    name: "still in the 80s",
    img: "track-21.jpg",
    audio: "still-in-the-80s",
    text: "late 80's break beat trance",
    copy: "Dusque 2010",
    tunecode: "141111KP",
  },
  {
    name: "first synth",
    img: "track-20.jpg",
    audio: "first-synth",
    text: "synth four on the floor open clean sound",
    copy: "Dusque 2010",
    tunecode: "141112CR",
  },
  {
    name: "chaser",
    img: "track-2.jpg",
    audio: "chaser",
    text: "car chaser drum and bass a hit with a bullet",
    copy: "Dusque 2010",
    tunecode: "141112BV",
  },
  {
    name: "clean and safe",
    img: "track-3.jpg",
    audio: "clean-and-safe",
    text: "swing with strings and safe sound",
    copy: "Dusque 2010",
    tunecode: "141112BT",
  },
  {
    name: "contact",
    img: "track-9.svg",
    audio: "contact",
    text: "sinister dark trance",
    copy: "Dusque 2010",
    tunecode: "141112CU",
  },
  {
    name: "floatee",
    img: "track-22.jpg",
    audio: "floatee",
    text: "anthem strings, latin beat, delay guitar",
    copy: "Dusque 2010",
    tunecode: "141112CM",
  },
  {
    name: "dub plate",
    img: "track-19.jpg",
    audio: "dub-plate",
    text: "dub back beat groove",
    copy: "Dusque 2010",
    tunecode: "141112BU",
  },
  {
    name: "funky brass",
    img: "track-4.jpg",
    audio: "funky-brass",
    text: "brassy brookside city limits",
    copy: "Dusque 2010",
    tunecode: "141112CN",
  },
  {
    name: "gliders",
    img: "track-5.jpg",
    audio: "gliders",
    text: "slide and glide strings with delayed piano",
    copy: "Dusque 2010",
    tunecode: "141112BW",
  },
  {
    name: "track star",
    img: "track-6.jpg",
    audio: "track-star",
    text: "insistent break beat stereo imaging and anthem strings",
    copy: "Dusque 2010",
    tunecode: "141112CP",
  },
  {
    name: "warning",
    img: "track-7.jpg",
    audio: "warning",
    text: "swing beat with filtered vocoda vocals",
    copy: "Dusque 2010",
    tunecode: "141111KM",
  },

  {
    name: "weird",
    img: "track-8.svg",
    audio: "weird",
    text: "dark howling from the off beat caves",
    copy: "Dusque 2010",
    tunecode: "141112CQ",
  },
  {
    name: "steady-now",
    img: "track-23.png",
    audio: "steady-now",
    text: "s s s steddy now, steady now, steady now, steady now",
    copy: "Dusque 1996",
    tunecode: "--------",
  },
]);

const play = ref(false);
const audioElement = ref(null);
const tween = ref(null);

function shuffleM(arra1) {
  let ctr = arra1.length;
  while (ctr > 0) {
    let index = Math.floor(Math.random() * ctr);
    ctr--;
    let temp = arra1[ctr];
    arra1[ctr] = arra1[index];
    arra1[index] = temp;
  }
  // Replace tracks array contents
  for (let i = 0; i < arra1.length; i++) {
    tracks[i] = arra1[i];
  }
}

function exit() {
  if (play.value && audioElement.value) {
    audioElement.value.pause();
  }
  if (tween.value) tween.value.pause();
  router.push("/");
}

function next(track) {
  if (play.value && audioElement.value) {
    audioElement.value.pause();
  }
  if (tween.value) tween.value.pause();

  let idx = track + 1;
  if (idx > total) {
    idx = 0;
  }
  //shuffleM([...tracks]);
  play.value = false;
  router.push("/" + tracks[idx].audio + "/");
}

function prev(track) {
  if (play.value && audioElement.value) {
    audioElement.value.pause();
  }
  if (tween.value) tween.value.pause();

  let idx = track - 1;
  if (idx < 0) {
    idx = total;
  }
  //if (audioElement.value) audioElement.value.pause();
  play.value = false;
  router.push("/" + tracks[idx].audio + "/");
}

function pause() {
  if (audioElement.value) audioElement.value.pause();
  if (tween.value) tween.value.pause();
  play.value = false;
}

function startPlay(select) {
  if (!play.value) {
    audioElement.value = new Audio(loc + tracks[select].audio + ".mp3");
    audioElement.value.play();
    if (tween.value) tween.value.play();
    play.value = true;
  }
}

onMounted(() => {
  tween.value = gsap.to("#fan", {
    duration: 80,
    rotation: 360,
    ease: "none",
    repeat: -1,
    paused: true,
  });
});
</script>
<template>
  <main>
    <div
      class="relative mx-auto my-4 block h-[calc(100vh-80px)] items-center justify-between rounded-t-full border-4 border-dotted border-dusque-red from-black/70 to-blue-300/30 p-4 sm:border-8 sm:p-4 sm:w-170"
      ref="top"
    >
      <div>
        <div id="fan-box" class="relative top-0 sm:h-auto text-center">
          <div
            ref="fan"
            id="fan"
            class="relative top-0 h-auto w-full bg-transparent"
          >
            <div>
              <img src="/assets/images/acid-test.svg" />
            </div>
          </div>

          <div
            class="absolute top-40 block h-auto w-full text-center sm:top-76"
          >
            <div class="absolute -top-40 my-10 block w-full sm:-top-80">
              <div
                class="relative mx-auto h-full w-3/5 items-center rounded-t-full border-4 border-dashed border-black bg-black/50 py-10 sm:top-20 sm:border-8 sm:px-8 sm:py-20"
              >
                <NuxtLink to="/">
                  <img
                    class="h-auto w-full"
                    src="/assets/images/dusque_.svg"
                    alt="dusque"
                    title="dusque"
                  />
                </NuxtLink>
                <div class="relative mx-auto sm:px-14 sm:pt-0 pt-3 p-1 sm:top-0 -top-4">
                  <iframe
                    scrolling="no"
                    style="border: 0; width: 100%; height: 33px"
                    src="https://bandcamp.com/band_follow_button_classic/2954371049"
                  ></iframe>
                </div>
              </div>
            </div>
            <div class="w-full sm:mb-3">
              <div
                class="tune relative mx-auto block w-full bg-neutral-600/50 py-2 text-center font-normal text-slate-100 sm:w-2/3 sm:rounded-full"
              >
                <p>&copy; {{ props.pageMeta.copy }}</p>
                <p>
                  PRS Tunecode
                  <strong>{{ props.pageMeta.tunecode }}</strong>
                </p>
              </div>
            </div>
            <div
              @click="startPlay(props.pageMeta.track)"
              class="relative w-full sm:h-auto h-90 overflow-hidden"
            >
              <div class="relative h-auto w-full float-right">
                <img
                  class=""
                  :src="
                    '/dusqueData/audio-video/tracks/img/' + props.pageMeta.img
                  "
                  :alt="props.pageMeta.name + ' soundtrack'"
                  :title="props.pageMeta.name + ' soundtrack'"
                />
              </div>
              <div
                class="relative bottom-0 w-full py-3 text-slate-100"
              >
                <h2 class="font-display text-2xl">
                  {{ props.pageMeta.title }}
                </h2>
                <p class="text-xl font-extralight">
                  {{ props.pageMeta.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div class="sm:relative top-53 relative mx-auto">
          <div
            class="mx-auto w-86 items-center bg-neutral-900/70 h-auto px-2 py-2 sm:rounded-full mb-4 border-4 border-dusque-red"
          >
            <ul class="relative flex items-center space-x-2.5">
              <li>
                <button
                  @click="pause()"
                  class="inline-block h-14 w-14 rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red p-0 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
                  name="pause"
                  title="pause"
                >
                  <font-awesome
                    icon=" fa-circle-stop"
                    class="relative top-0.5 mx-auto w-full items-center text-3xl text-dusque-yellow"
                  />
                </button>
              </li>
              <li>
                <button
                  @click="prev(props.pageMeta.track)"
                  class="inline-block h-14 w-14 rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red p-0 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
                  name="previous"
                  title="previous"
                >
                  <font-awesome
                    icon=" fa-circle-arrow-left"
                    class="relative top-0.5 mx-auto w-full items-center text-3xl text-dusque-yellow"
                  />
                </button>
              </li>
              <li>
                <button
                  @click="startPlay(props.pageMeta.track)"
                  class="inline-block h-14 w-14 rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red p-0 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
                  name="play"
                  :title="'play ' + tracks[props.pageMeta.track].name"
                >
                  <font-awesome
                    icon=" fa-circle-play"
                    class="relative top-0.5 mx-auto w-full items-center text-3xl text-dusque-yellow"
                  />
                </button>
              </li>
              <li>
                <button
                  @click="next(props.pageMeta.track)"
                  class="inline-block h-14 w-14 rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red p-0 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
                  name="next"
                  title="next"
                >
                  <font-awesome
                    icon=" fa-circle-arrow-right"
                    class="relative top-0.5 mx-auto w-full items-center text-3xl text-dusque-yellow"
                  />
                </button>
              </li>
              <li>
                <button
                  @click="exit()"
                  class="inline-block h-14 w-14 rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red p-0 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
                  name="exit"
                  title="exit"
                >
                  <font-awesome
                    icon="fa-circle-xmark"
                    class="relative top-0.5 mx-auto w-full items-center text-3xl text-dusque-yellow"
                  />
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
