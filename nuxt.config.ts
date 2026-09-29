// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/global.css"],
  ssr: true,
  vite: {
    plugins: [tailwindcss()] as any,
  },
  modules: [
    "@nuxt/image",
    "@nuxtjs/seo",
    "@vesp/nuxt-fontawesome",
    "v-gsap-nuxt",
    "@pinia/nuxt",
  ],
  site: {
    url: "https://dusque.net",
    name: "dusque",
    description: "dusque - Join the future",
    trailingSlash: true, // handles everything if using Nuxt SEO
  },
  app: {
    head: {
      title: "dusque", // default fallback title
      htmlAttrs: {
        lang: "en",
      },
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        {
          rel: "icon",
          type: "image/png",
          sizes: "16x16",
          href: "/img/favicon-16x16.png",
        },
        {
          rel: "icon",
          type: "image/ico",
          href: "/favicon-32x32.ico",
        },
        {
          rel: "icon",
          type: "image/png",
          href: "/img/favicon/favicon-32x32.png",
        },

        {
          rel: "apple-touch-icon",
          href: "/img/favicon/apple-touch-icon.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "60x60",
          href: "/img/favicon/apple-touch-icon-60x60.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "76x76",
          href: "/img/favicon/apple-touch-icon-76x76.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "120x120",
          href: "/img/favicon/apple-touch-icon-120x120.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "152x152",
          href: "/img/favicon/apple-touch-icon-152x152.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/img/favicon/apple-touch-icon-180x180.png",
        },
        {
          rel: "mask-icon",
          href: "/img/favicon/safari-pinned-tab.svg",
          color: "#000000",
        },
        {
          rel: "icon",
          type: "image/png",
          href: "/img/favicon/ms-icon-144x144.png",
        },
        {
          rel: "icon",
          type: "image/png",
          href: "/img/favicon/android-icon-192x192.png",
        },
        { rel: "shortcut icon", href: "/img/favicon/favicon.png" },
      ],
      meta: [
        {
          name: "google-site-verification",
          content: "munEtMGRD3oLTWUB26nrDAYeuFmOVbjPeOESmjzA1Uk",
        },
        { name: "author", content: "roland alderson dusque.net" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#000000" },
        { name: "application-name", content: "Dusque" },
        { name: "apple-mobile-web-app-title", content: "Dusque" },
        { name: "mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-status-bar-style", content: "black" },
        { name: "msapplication-TileColor", content: "#000000" },
        {
          name: "msapplication-TileImage",
          content: "/img/favicon/ms-icon-144x144.png",
        },
        {
          property: "og:title",
          content:
            "Dusque an original band playing dance music from trance and rave to house with a techno funk edge",
        },
        {
          property: "og:url",
          content: "https://dusque.net/",
        },
        {
          property: "og:image",
          content: "/img/icon/apple-touch-icon-60x60.png",
        },
        {
          property: "og:image",
          content: "/img/icon/apple-touch-icon-60x60.png",
        },
        { property: "og:site_name", content: "Dusque" },
        { property: "og:locale", content: "en_GB" },
        { property: "og:type", content: "website" },
      ],
    },
  },
  fontawesome: {
    icons: {
      solid: [
        "faHouse",
        "faVideo",
        "faMusic",
        "faSliders",
        "faEnvelope",
        "faCircleXmark",
        "faCircleArrowRight",
        "faCircleArrowLeft",
        "faCirclePlay",
        "faCircleQuestion",
        "faCircleStop",
      ],
    },
  },
});