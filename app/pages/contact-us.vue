<script setup>
const pageMeta = {
  robots: "all",
  title: "Contact Us",
  canonical: "contact-us",
  description: "London to Milton Keynes area contact Dusque on info@dusque.net",
  keywords: "Rave music 1990, House, dance, trance, contact, web-candy",
};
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
            contact
          </h1>
          <p class=" text-center text-neutral-100 text-xl">
            Dusque the niche electronic/dance project,<br /> they are an independent underground live electronic act</p>
          <div>
            <div class="bg-neutral-900 px-4 text-center pb-4">
              <a href="https://web-candy.com">
                <img
                  class="mx-auto w-60 items-center"
                  src="../assets/images/dusque_sun.svg"
                  alt
                />
              </a>
              <p class="text-xl text-neutral-100">
                email :<a href="mailto:info@dusque.net">info@duque.net</a>
              </p>
            </div>
            <div
              class="py-11 text-center font-display text-xl text-neutral-100"
            >
              <p class="small">
                Single Page Application built by Web Candy Studios
              </p>
              <div class="m-4">
                <p class="text-center">
                  <a href="https://web-candy.com">
                    <img
                      class="mx-auto items-center"
                      src="../assets/images/web-candy-logo.png"
                      alt
                    />
                  </a>
                </p>
                <p class="small">&copy; 2016</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </PageLayout>
</template>
