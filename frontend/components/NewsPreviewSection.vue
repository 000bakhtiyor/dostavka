<script setup lang="ts">
import { newsItems } from '~/data/news'
</script>

<template>
  <section class="shell py-10 sm:py-14">
    <div class="panel p-6 sm:p-10">
      <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-3xl">
          <p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Yangiliklar</p>
          <h2 class="section-title mt-5">Dostavkamizga yangi savdo nuqtalari qo'shilmoqda.</h2>
          <p class="section-copy">
            Sayt faqat katalog emas. Yangi hamkorlar, yangi mahsulotlar va kengaygan assortiment ham shu yerda ko'rsatiladi.
          </p>
        </div>

        <NuxtLink
          to="/news"
          class="inline-flex rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--brand-dark)]"
        >
          Barcha yangiliklarni ko'rish
        </NuxtLink>
      </div>

      <div class="mt-8 grid gap-4 md:grid-cols-2">
        <article
          v-for="item in newsItems"
          :key="item.title"
          class="rounded-[24px] border border-[var(--line)] bg-white/75 p-5"
        >
          <div class="flex items-center justify-between gap-3">
            <span class="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
              {{ item.badge }}
            </span>
            <span class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              {{ item.dateLabel }}
            </span>
          </div>
          <h3 class="mt-4 text-xl font-bold">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-[var(--muted)]">{{ item.summary }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
