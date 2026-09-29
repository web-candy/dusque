<script setup>
const pageMeta = {
  robots: "all",
  title: "Gear and Studio Setup",
  canonical: "gear",
  description:
    "dusque - information on musical instruments ,synthezisers - Ableton Live 9 is used on a laptop to run samples these are triggered live via USB MIDI from the Novation Launchkey 49 - with a Sei Bass original 4 string Headless",
  keywords:
    "ableton live, launchkey, launch pad, arturia, fairlight, t-shirt, dance, roland, synth, Sei Bass, siel mono",
};
const welcome = ref([
  {
    name: "Ableton Live 12",
    url: "/",
    src: "ableton-12.jpg",
    alt: "ableton live 12 ",
    text: "Ableton Live 12 is used on a laptop to run samples these are triggered 'live' via USB MIDI from the Arturia Keylab and Novation Launchkey 49. In a similar way as the Prodigy. 'Loops' are played from the pads. ",
  },
  {
    name: "Keyboard set up",
    url: "/",
    src: "keys-2.jpg",
    alt: "keyboard setup",
    text: "Novation Launchkey 49 is used to play lead lines using samples and softsynths from Ableton and Reason 13. ",
  },
  {
    name: "Keyboard set up",
    url: "/",
    src: "keys-1.jpg",
    alt: "keyboard setup",
    text: "The Arturia Keylab 49 is used to control the Ableton sampler/softsynths or Arturia soft synths and Fairlight sampler which supplies the samples. the sequencer is controlled from here too. ",
  },
  {
    name: "Keyboard set up",
    url: "/",
    src: "launch-pad.jpg",
    alt: "keyboard setup",
    text: "The Launchpad is used to trigger samples and loops from Ableton Live 12. The Launchpad is connected via USB to the laptop.",
  },
  {
    name: "Apple Macbook Air",
    url: "/",
    src: "macbook-air-2.jpg",
    alt: "Apple Macbook Air",
    text: "Apple Macbook Air - 15 inch M5 runs Ableton Live (loops ,sequencing and sample/synths), Reason 13 (outboard gear & synths) and Arturia software ( soft synths Jup-8, Mini, Prophet and Fairlight sampler).",
  },
  {
    name: "Aturia V-Collection",
    url: "/",
    src: "fairlight.jpg",
    alt: "Fairlight Sampler",
    text: "Arturia Fairlight software sampler to suply the samples for keyboards, 'loops' are run directly from Ableton and keyboard pads",
  },

  {
    name: "Siel Mono Synth",
    url: "/",
    src: "siel-2.jpg",
    alt: "Siel Mono Synth",
    text: "Siel Mono Synth is used as a lead synth and to create atmospheric textures and pads for the music. bought in the 1980s. It has a very distinctive sound and is used to create textures and pads and delayed rifs. It also has a custom sf control paint job and radio active stickers. ",
  },
  {
    name: "Zoom U-24 USB Audio Interface",
    url: "/",
    src: "zoom.jpg",
    alt: "Zoom U-24 USB Audio Interface",
    text: "Zoom U-24 USB Audio Interface, Two mic/line inputs, Analog Output - Main Out L/R, MIDI I/O, USB recording interface to get the sound out of the laptop",
  },
  {
    name: "Studio 2",
    url: "/",
    src: "studio-2.jpg",
    alt: "Studio 2",
    text: "Studio 2 is used for practicing, writing and producing music. It is equipped with random audio gear and software.",
  },
  {
    name: "Lynda's short-scale Bass",
    url: "/",
    src: "Sire-1.jpg",
    alt: "Lynda's Sire Marcus Miller",
    text: "Sire Marcus Miller",
  },
  {
    name: "",
    url: "/",
    src: "Sire-2.jpg",
    alt: "Lynda's Sire Marcus Miller",
    text: "Close up of machine head and headstock of Sire Marcus Miller",
  },
  {
    name: "",
    url: "/",
    src: "Sire-3.jpg",
    alt: "Lynda's Sire Marcus Miller",
    text: "Due to arthritis I wanted to try a short-scale bass. After trying six short-scale basses I found the Sire Marcus Miller, (under £400), to be the best fit. Surprisingly, it was the cheapest option I tried. I find it easy to play and that's the main thing.",
  },
  {
    name: "",
    url: "/",
    src: "bass-cab-pedals.jpg",
    alt: "Lynda's Bass cab and pedals",
    text: "I use the DigiTech Whammy 5 pedal for different harmonies, especially to thicken up bass parts with a lower octave. The dive-bomb effect is my favourite, and it also has a useful chorus setting. The Electro-Harmonix POG2 creates polyphonic harmonies, with lower-octave and chorus effects similar to the Whammy. It is great for generating ethereal synth sounds. I use the Boss RC-10R Rhythm Loop Station to practise scales with a drum rhythm and over looped chords. My Markbass CMD 121H combo sounds great, with 300W RMS at 8 ohms, a 12-inch speaker, and a 1-inch compression driver with a horn. It is ideal for smaller venues, while the DI output makes it useful for larger venues and for recording.",
  },
  {
    name: "Lynda's Sei Bass",
    url: "/",
    src: "bass_parts.jpg",
    alt: "Lynda's Sei Bass parts",
    text: "Lynda's Sei Bass parts",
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
      <div class="mx-auto w-full items-center justify-between" ref="top">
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
                <NuxtLink :to="pic.url">
                  <NuxtImg
                    class="w-full"
                    :src="'/dusqueData/img/' + pic.src"
                    :alt="pic.alt"
                    :title="pic.alt"
                    width="870"
                    height="377"
                    loading="lazy"
                  />
                </NuxtLink>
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
