<script setup lang="ts">
const route = useRoute()

const isProductsPage = computed(() => route.path === '/products')
const isNewsPage = computed(() => route.path === '/news')
const isHomePage = computed(() => route.path === '/')
</script>

<template>
  <header class="shell sticky top-0 z-30 pt-4 sm:pt-6">
    <div class="panel mobile-header px-4 py-4 sm:px-6">
      <div class="flex items-center justify-between gap-3">
        <div>
          <NuxtLink to="/" class="block">
            <p class="text-base font-black uppercase tracking-[0.18em] text-[var(--brand-dark)] sm:text-lg sm:tracking-[0.22em]">
              Lagandi Shop
            </p>
            <p class="text-sm text-[var(--muted)]">
              Qarshi va Lagandi uchun tez buyurtma
            </p>
          </NuxtLink>
        </div>

        <TelegramOpenButton
          label="Telegram"
          class="inline-flex shrink-0 rounded-full bg-[var(--text)] px-4 py-3 text-center text-sm font-semibold text-white transition hover:opacity-90"
        >
        </TelegramOpenButton>
      </div>

      <nav class="mt-4 grid grid-cols-3 gap-2 lg:hidden">
        <NuxtLink
          to="/"
          class="mobile-tab"
          :class="{ 'mobile-tab-active': isHomePage }"
        >
          Bosh sahifa
        </NuxtLink>
        <NuxtLink
          to="/products"
          class="mobile-tab"
          :class="{ 'mobile-tab-active': isProductsPage }"
        >
          Mahsulotlar
        </NuxtLink>
        <NuxtLink
          to="/news"
          class="mobile-tab"
          :class="{ 'mobile-tab-active': isNewsPage }"
        >
          Yangiliklar
        </NuxtLink>
        <a href="/#imkoniyatlar" class="mobile-tab">
          Afzalliklar
        </a>
        <a href="/#boglanish" class="mobile-tab">
          Aloqa
        </a>
        <a href="/#manzil" class="mobile-tab">
          Manzil
        </a>
      </nav>

      <div class="mt-4 hidden items-center justify-between gap-4 lg:flex">
        <nav class="flex flex-wrap items-center gap-2 text-sm font-medium text-[var(--muted)]">
          <NuxtLink
            to="/"
            class="shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]"
            :class="{ 'bg-white text-[var(--text)]': isHomePage }"
          >
            Bosh sahifa
          </NuxtLink>
          <a
            href="/#imkoniyatlar"
            class="shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]"
          >
            Imkoniyatlar
          </a>
          <a
            href="/#manzil"
            class="shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]"
          >
            Manzil
          </a>
          <a
            href="/#qanday-ishlaydi"
            class="shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]"
          >
            Qanday ishlaydi
          </a>
          <NuxtLink
            to="/products"
            class="shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]"
            :class="{ 'bg-white text-[var(--text)]': isProductsPage }"
          >
            Mahsulotlar
          </NuxtLink>
          <NuxtLink
            to="/news"
            class="shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]"
            :class="{ 'bg-white text-[var(--text)]': isNewsPage }"
          >
            Yangiliklar
          </NuxtLink>
        </nav>

        <TelegramOpenButton
          label="Telegram guruh"
          class="rounded-full bg-[var(--text)] px-4 py-2 text-center text-sm font-semibold text-white transition hover:opacity-90"
        >
        </TelegramOpenButton>
      </div>
    </div>
  </header>
</template>
