<script setup>
const pageMeta = {
  robots: "all",
  title: "Gear",
  canonical: "gear",
  description:
    "dusque - information on musical instruments ,synthezisers - Ableton Live 9 is used on a laptop to run samples these are triggered live via USB MIDI from the Novation Launchkey 49 - with a Sei Bass original 4 string Headless",
  keywords:
    "ableton live, launchkey, launch pad, arturia, fairlight, t-shirt, dance, roland, synth, Sei Bass, siel mono",
};
const welcome = ref([
  {
    name: "Ableton Live 10",
    url: "/",
    src: "ableton-live-10.jpg",
    alt: "ableton live 10 ",
    text: "Ableton Live 10 is used on a laptop to run samples these are triggered 'live' via USB MIDI from the Arturia Keylab and Novation Launchkey 49. In a similar way as the Prodigy. 'Loops' are played from the pads. ",
  },
  {
    name: "Keyboard set up",
    url: "/",
    src: "arturia.jpg",
    alt: "keyboard setup",
    text: "Two keybords and pc for playing soft synths, samplers and loops",
  },
  {
    name: "Republic of Gamers STRIX",
    url: "/",
    src: "rog-strix.jpg",
    alt: "ROG Strix gaming pc",
    text: "ROG Strix - Processors Intel i7 runs Ableton Live and Arturia software",
  },
  {
    name: "Aturia V-Collection",
    url: "/",
    src: "fairlight.jpg",
    alt: "Fairlight Sampler",
    text: "Arturia Fairlight software sampler to suply the samples for keyboards, 'loops' are run directly from Ableton and keyboard pads",
  },
  {
    name: "Novation Launchkey 49",
    url: "/",
    src: "launchkey-49.jpg",
    alt: "Launchkey 49",
    text: "Launchkey MIDI keyboard controller conected via USB mainy for playing lead/top line ",
  },
  {
    name: "Arturia keylab 49",
    url: "/",
    src: "arturia-2.jpg",
    alt: "Arturia keylab 49",
    text: "Arturia Keylab 49 keaybord controller conected via USB with RGB pads to control the 'loops'",
  },
  {
    name: "Zoom U-24 USB Audio Interface",
    url: "/",
    src: "zoom.jpg",
    alt: "Zoom U-24 USB Audio Interface",
    text: "Zoom U-24 USB Audio Interface, Two mic/line inputs, Analog Output - Main Out L/R, MIDI I/O, USB recording interface to get the sound out of the laptop",
  },

  {
    name: "Lynda's Sei Bass",
    url: "/",
    src: "bass_parts.jpg",
    alt: "dusque sei bass parts",
    text: "dusque sei bass parts",
    news: [
      // detail text
      {
        para: "My new bass will be a Sei Bass original 4 string Headless. Sei basses are made and designed by Martin Petersen at his workshop in the Bass Gallery, Camden.  Also working with Martin is John Chapman.",
      },
      {
        para: "Martin and John are both highly talented craftsmen producing basses made to the finest standards. Within the standard specification there are many options available to customise your bass from choice of woods, circuitry and pickups. A Sei bass is not only an outstanding instrument but also a piece of art.",
      },
    ],
    small: "",
  },
  {
    name: "Sei Bass prior to electrics being fitted",
    url: "/",
    src: "bass_back.jpg",
    alt: "Lynda's Sei Bass prior to electrics",
    text: "Lynda's Sei Bass prior to electrics being fitted",
    news: [
      // detail text
      { para: "Here are the specs of my bass:" },
      { para: "34 Scale - 7 piece neck - wenge and maple" },
      {
        para: "24 fret macassar ebony fingerboard. - High figure facings – 5 piece body.",
      },
      {
        para: "Ash body - Walnut veneer front and back - Gloss finish.",
      },
      {
        para: "Red side LED's - John East pre amp. - Bartolini pickups.",
      },
    ],
    small: "",
  },
  {
    name: "Sei Bass back from finishers",
    url: "/",
    src: "bass_front.jpg",
    alt: "Dusque sei bass front no hardware",
    text: "Dusque sei bass front no hardware",
  },
  {
    name: "Lynda's Sei Bass close up",
    url: "/",
    src: "bass_front_2.jpg",
    alt: "Sei Bass close up",
    text: "Sei Bass close up",
    news: [
      // detail text
      {
        para: "After my last chat with Martin we decided to go for a Schack Pre amp  for more versatility as you can see the bass is back from the finishers and just needs the electrics and hardware to be fitted. When this is finished I think it's going to be everything I hope for and more.",
      },
    ],
    small: "",
  },
  {
    name: "Lynda's Sei Bass now it's varnished",
    url: "/",
    src: "bass2_back.jpg",
    alt: "Lynda's Sei Bass now it's varnished",
    text: "Lynda's Sei Bass now it's varnished",
  },
  {
    name: "Completed Sei Bass ",
    url: "/",
    src: "bass2_front_3.jpg",
    alt: "Lynda's Sei Bass the front varnished close up",
    text: "Lynda's Sei Bass the front varnished close up",
    news: [
      // detail text
      {
        para: "My bass is finished! I've just collected it and it has been worth the wait. The craftsmanship is top quality. Martin and John have done a first class job. I'm now just trying it out with my Markbass CMD 121H combo getting used to the possible EQ settings. So far it all sounds good with plenty of versatility.",
      },
    ],
  },
  {
    name: "Sei Bass close up of logo",
    url: "/",
    src: "bass_finished_logo.jpg",
    alt: "Lynda's Sei Bass now it's varnished",
    text: "Lynda's Sei Bass now it's varnished",
  },
  {
    name: "Lynda's Sei Bass now it's varnished",
    url: "/",
    src: "bass_finished_f1.jpg",
    alt: "Lynda's Sei Bass now it's varnished",
    text: "Lynda's Sei Bass now it's varnished",
  },
  {
    name: "Sei Bass full length",
    url: "/",
    src: "bass_finished_f2.jpg",
    alt: "Sei Bass full length",
    text: "Sei Bass full length",
  },
  {
    name: "Lynda's Sei Bass close up of bridge",
    url: "/",
    src: "bass_finished_bridge.jpg",
    alt: "Lynda's Sei Bass close up of bridge",
    text: "Lynda's Sei Bass close up of bridge",
  },
]);
</script>
<template>
  <PageLayout :pageMeta="pageMeta">
    <template v-slot:pageMid>
      <div
        class="mx-auto w-full items-center justify-between"
        ref="top"
      >
        <div>
          <h1 class="font-display text-5xl text-dusque-red text-center py-11">
            Gear
          </h1>
          <div>
            <div v-for="pic in welcome" :key="pic.id">
              <div class="bg-neutral-900 text-neutral-100 text-xl mb-4">
                <h2 class="font-display sm:text-3xl text-xl px-2 text-center">
                  {{ pic.name }}
                </h2>
                <router-link :to="pic.url">
                  <NuxtImg
                    class="w-full"
                    :src="'/dusqueData/img/' + pic.src"
                    :alt="pic.alt"
                    :title="pic.alt"
                    width="870"
                    height="377"
                    loading="lazy"
                  />
                </router-link>
                <p class="pb-6 pt-1 px-2">{{ pic.text }}</p>
              </div>
              <div
                v-if="pic.news"
                class="pb-6 pt-1 px-2 bg-neutral-700 text-neutral-100 text-lg text-justify"
              >
                <p v-for="report in pic.news" :key="report.id">
                  {{ report.para }}
                </p>
                <p>{{ pic.small }}</p>
              </div>
            </div>
            <div class="pic">
              <p>
                take a look at what they do @
                <a class="topb" href="https://www.seibass.com" target="_blank"
                  >www.seibass.com</a
                >
              </p>
            </div>
            <div class="pic">
              <p>
                <br />
                <br />
              </p>
            </div>
          </div>
        </div>
      </div>
    </template>
  </PageLayout>
</template>
