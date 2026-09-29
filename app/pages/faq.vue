<script setup>
const pageMeta = {
  robots: "all",
  title: "Frequently Asked Questions",
  canonical: "faq",
  description:
    "Frequently asked questions about Dusque, booking, and the underground electronic music project.",
  keywords:
    "FAQ, Dusque, electronic music, live performance, booking, rave, dance music",
};

const faqs = [
  {
    question: "What is Dusque?",
    answer:
      "Dusque is an underground electronic and dance music project with a focus on live, club-ready sound design, mood, and movement. The project draws from rave, trance, dance, and darker electronic influences.",
  },
  {
    question: "What kind of music do you play?",
    answer:
      "The sound sits around electronic dance and underground club energy, with strong hooks, rhythm, and a dark, atmospheric edge. Expect a blend of dance-floor momentum and memorable melodic detail.",
  },
  {
    question: "Can I book Dusque for an event?",
    answer:
      "Yes. For bookings, performances, collaborations, and production enquiries, get in touch through the contact page or by emailing info@dusque.net.",
  },
  {
    question: "Do you work on remixes or custom music?",
    answer:
      "Dusque is open to creative work that fits the project’s style, including collaborations, live appearances, and audio-based partnerships. Reach out with the brief and the context.",
  },
  {
    question: "Where is Dusque based?",
    answer:
      "Dusque is rooted in the UK underground electronic scene, with influences and activity shaped by the wider dance and live music culture across the region.",
  },
  {
    question: "How can I stay updated?",
    answer:
      "Use the links on the site to explore the tracks and media, and contact the project directly for current bookings, releases, and collaborations. we are on bandcamp and social media, and you can sign up for the mailing list to receive updates on new music, events, and news.",
  },
];
</script>

<template>
  <PageLayout :pageMeta="pageMeta">
    <template v-slot:pageMid>
      <div class="mx-auto w-full items-center justify-between">
        <div>
          <h1 class="font-display text-5xl text-dusque-red text-center py-11">
            faq
          </h1>

          <p class="text-center text-neutral-100 text-xl">
            Common questions about the Dusque project, sound, and bookings.
          </p>

          <div class="bg-neutral-900 px-5 py-6 mt-8 text-neutral-100">
            <div
              v-for="item in faqs"
              :key="item.question"
              class="mb-6 border-b border-neutral-700 pb-5 last:mb-0 last:border-b-0 last:pb-0"
            >
              <h2 class="font-display text-2xl text-dusque-yellow mb-2">
                {{ item.question }}
              </h2>
              <p class="text-lg leading-relaxed text-neutral-200">
                {{ item.answer }}
              </p>
            </div>
          </div>

          <div class="py-11 text-center">
            <p class="text-neutral-100 text-xl mb-4">Need something else?</p>
            <NuxtLink
              to="/contact-us/"
              class="inline-block rounded-full border-2 border-dusque-red bg-dusque-red px-6 py-2 text-lg font-display text-dusque-yellow hover:bg-black hover:border-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow"
            >
              contact dusque
            </NuxtLink>
          </div>
          <div class="py-11 text-center">
            <p class="text-neutral-100 text-xl mb-4">
              Follow us on bandcamp and social media for the latest updates!
            </p>
            <div class="w-1/2 mx-auto">
              <iframe
                scrolling="no"
                style="border: 0; width: 100%; height: 33px"
                src="https://bandcamp.com/band_follow_button_classic/2954371049"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </template>
  </PageLayout>
</template>
