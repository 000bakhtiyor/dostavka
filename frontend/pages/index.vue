<script setup lang="ts">
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl

useSeoMeta({
  title: "Lagandi Shop | Telegram guruh orqali buyurtma",
  description:
    "Lagandi Shop mahsulotlarini ko'ring, @ochiq_savdo_uz Telegram guruhiga kiring va Qarshi, Lagandi bo'yicha buyurtmani tez yuboring.",
  ogTitle: "Lagandi Shop | Telegram guruh orqali buyurtma",
  ogDescription:
    "Lagandi Shop mahsulotlarini ko'ring, @ochiq_savdo_uz Telegram guruhiga kiring va Qarshi, Lagandi bo'yicha buyurtmani tez yuboring.",
  ogUrl: siteUrl,
  ogImage: `${siteUrl}/og-cover.svg`,
  twitterTitle: "Lagandi Shop | Telegram guruh orqali buyurtma",
  twitterDescription:
    "Lagandi Shop mahsulotlarini ko'ring, @ochiq_savdo_uz Telegram guruhiga kiring va Qarshi, Lagandi bo'yicha buyurtmani tez yuboring.",
  twitterImage: `${siteUrl}/og-cover.svg`
})
</script>

<template>
  <main>
    <AppHeader />
    <HeroSection />
    <FeaturesSection />
    <ProcessSection />
    <CatalogPreview />
    <DeliveryInfoSection />
    <MapSection />
    <NewsPreviewSection />
    <ContactSection />
    <MobileActionBar />
  </main>
</template>
