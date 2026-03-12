const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000'
const siteName = 'Lagandi Shop'
const defaultTitle = 'Lagandi Shop | Telegram orqali tez buyurtma'
const defaultDescription =
  "Lagandi Shop mahsulotlarini ko'ring, @ochiq_savdo_uz Telegram guruhiga o'ting va Qarshi, Lagandi bo'yicha buyurtmani tez yuboring."
const ogImage = `${siteUrl}/og-cover.svg`

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ['@nuxtjs/tailwindcss'],
  nitro: {
    preset: 'netlify'
  },
  runtimeConfig: {
    public: {
      siteUrl
    }
  },
  app: {
    head: {
      title: defaultTitle,
      meta: [
        {
          name: 'description',
          content: defaultDescription
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1'
        },
        {
          property: 'og:type',
          content: 'website'
        },
        {
          property: 'og:site_name',
          content: siteName
        },
        {
          property: 'og:title',
          content: defaultTitle
        },
        {
          property: 'og:description',
          content: defaultDescription
        },
        {
          property: 'og:url',
          content: siteUrl
        },
        {
          property: 'og:image',
          content: ogImage
        },
        {
          property: 'og:image:secure_url',
          content: ogImage
        },
        {
          property: 'og:image:type',
          content: 'image/svg+xml'
        },
        {
          property: 'og:image:width',
          content: '1200'
        },
        {
          property: 'og:image:height',
          content: '630'
        },
        {
          name: 'twitter:card',
          content: 'summary_large_image'
        },
        {
          name: 'twitter:title',
          content: defaultTitle
        },
        {
          name: 'twitter:description',
          content: defaultDescription
        },
        {
          name: 'twitter:image',
          content: ogImage
        }
      ],
      link: [
        {
          rel: 'canonical',
          href: siteUrl
        }
      ]
    }
  }
})
