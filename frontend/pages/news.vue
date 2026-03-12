<script setup lang="ts">
import { telegramGroupHandle, telegramGroupUrl } from '~/data/contact'
import { newsItems } from '~/data/news'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl

useSeoMeta({
  title: 'Yangiliklar | Lagandi Shop',
  description:
    "Dostavka xizmatimizga qo'shilgan yangi savdo nuqtalari va assortiment yangiliklarini ko'ring.",
  ogTitle: 'Yangiliklar | Lagandi Shop',
  ogDescription:
    "Dostavka xizmatimizga qo'shilgan yangi savdo nuqtalari va assortiment yangiliklarini ko'ring.",
  ogUrl: `${siteUrl}/news`,
  ogImage: `${siteUrl}/og-cover.svg`,
  twitterTitle: 'Yangiliklar | Lagandi Shop',
  twitterDescription:
    "Dostavka xizmatimizga qo'shilgan yangi savdo nuqtalari va assortiment yangiliklarini ko'ring.",
  twitterImage: `${siteUrl}/og-cover.svg`
})
</script>

<template>
  <main>
    <AppHeader />

    <section class="shell pb-8 pt-8 sm:pb-10 sm:pt-10">
      <div class="panel p-5 sm:p-10">
        <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-3xl">
            <p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Yangiliklar sahifasi</p>
            <h1 class="mt-5 text-3xl font-black leading-tight sm:text-5xl">
              Dostavkamizga
              <span class="text-[var(--brand)]">yangi hamkorlar</span>
              qo'shilmoqda
            </h1>
            <p class="mt-4 max-w-2xl text-[15px] leading-7 text-[var(--muted)] sm:mt-5 sm:text-lg">
              Mijozlar yangi mahsulot yoki yangi savdo nuqtasi qo'shilganini shu bo'limda ko'radi va
              keyin Telegram guruhga o'tib buyurtma beradi.
            </p>
          </div>

          <a
            :href="telegramGroupUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white"
          >
            {{ telegramGroupHandle }} ga kirish
          </a>
        </div>
      </div>
    </section>

    <section class="shell pb-16 sm:pb-20">
      <div class="grid gap-6">
        <article
          v-for="item in newsItems"
          :key="item.title"
          class="panel p-6 sm:p-8"
        >
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div class="flex items-center gap-3">
              <span class="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
                {{ item.badge }}
              </span>
              <span class="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                {{ item.dateLabel }}
              </span>
            </div>
            <a
              :href="telegramGroupUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm font-bold text-[var(--brand-dark)]"
            >
              Telegramda buyurtma berish
            </a>
          </div>

          <h2 class="mt-5 text-2xl font-bold sm:text-3xl">{{ item.title }}</h2>
          <p class="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            {{ item.summary }}
          </p>
        </article>
      </div>
    </section>

    <MobileActionBar />
  </main>
</template>
