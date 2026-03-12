<script setup lang="ts">
import { telegramGroupHandle, telegramGroupUrl } from '~/data/contact'

const highlights = [
  "Buyurtmalar Telegram guruhda tez qabul qilinadi",
  "Yangi mahsulot va narxlar bir joyda chiqadi",
  "Mahalliy va ishonchli assortiment"
]

const mobileShortcuts = [
  { label: 'Telegram guruh', href: telegramGroupUrl },
  { label: 'Mahsulotlar', href: '/products' },
  { label: 'Manzil', href: '/#manzil' }
]

const stats = [
  { value: '500+', label: "kundalik kerakli mahsulot" },
  { value: '7/7', label: 'hafta davomida buyurtma qabul qilish' },
  { value: 'Lagandi', label: "asosiy xizmat nuqtasi" }
]
</script>

<template>
  <section class="shell pb-12 pt-8 sm:pb-16 sm:pt-10">
    <div class="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div class="panel overflow-hidden p-5 sm:p-10">
        <span class="pill bg-[var(--accent-soft)] text-[var(--accent)]">
          Lagandi Shop: Telegram guruhga olib kirish
        </span>

        <h1 class="mt-5 max-w-3xl text-3xl font-black leading-tight sm:mt-6 sm:text-6xl">
          Lagandi Shop'da mahsulotlarni ko'ring,
          <span class="text-[var(--brand)]">Telegram guruhga kiring</span>
          va buyurtmani oson yuboring.
        </h1>

        <p class="mt-4 max-w-2xl text-[15px] leading-7 text-[var(--muted)] sm:mt-5 sm:text-lg">
          Lagandi qishlog'i va Qarshi atrofidagi mijozlar uchun eng qulay yo'l shu: sayt orqali
          mahsulotlarni ko'radi, keyin <strong>{{ telegramGroupHandle }}</strong> guruhiga o'tib
          buyurtma qoldiradi. Shu yerda yangi kelgan mahsulotlar, narxlar va dostavka e'lonlari ham beriladi.
        </p>

        <div class="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
          <TelegramOpenButton
            label="Telegram guruhga kirish"
            class="rounded-full bg-[var(--brand)] px-6 py-4 text-center text-base font-bold text-white transition hover:bg-[var(--brand-dark)] sm:py-3 sm:text-sm"
          >
          </TelegramOpenButton>
          <NuxtLink
            to="/products"
            class="rounded-full border border-[var(--line)] bg-white/70 px-6 py-4 text-center text-base font-bold text-[var(--text)] transition hover:bg-white sm:py-3 sm:text-sm"
          >
            Mahsulotlarni ko'rish
          </NuxtLink>
        </div>

        <div class="mt-4 rounded-[24px] border border-[var(--line)] bg-white/70 p-4">
          <p class="text-sm font-bold text-[var(--text)]">Nega Telegram?</p>
          <p class="mt-2 text-sm leading-6 text-[var(--muted)]">
            Odamlar ilova o'rnatmaydi, login qilmaydi. Bir bosishda guruhga kiradi, narxlarni ko'radi
            va buyurtmani yozib yuboradi.
          </p>
        </div>

        <div class="mobile-nav-scroll mt-4 flex gap-2 pb-1 sm:hidden">
          <a
            v-for="shortcut in mobileShortcuts"
            :key="shortcut.label"
            :href="shortcut.href"
            class="shrink-0 rounded-full border border-[var(--line)] bg-white/80 px-4 py-3 text-sm font-semibold text-[var(--text)]"
            :target="shortcut.href.startsWith('http') ? '_blank' : undefined"
            :rel="shortcut.href.startsWith('http') ? 'noopener noreferrer' : undefined"
          >
            {{ shortcut.label }}
          </a>
        </div>

        <ul class="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-3">
          <li
            v-for="item in highlights"
            :key="item"
            class="rounded-2xl border border-[var(--line)] bg-white/70 px-4 py-4 text-sm font-medium"
          >
            {{ item }}
          </li>
        </ul>
      </div>

      <div class="grid gap-6">
        <div class="panel p-5 sm:p-7">
          <p class="text-sm font-bold uppercase tracking-[0.2em] text-[var(--brand-dark)]">
            Telegram orqali buyurtma
          </p>

          <div class="mt-5 space-y-4">
            <div class="rounded-3xl bg-[var(--surface-strong)] p-4">
              <p class="text-sm text-[var(--muted)]">1-qadam</p>
              <p class="mt-1 text-lg font-bold">Saytdan mahsulotni ko'ring</p>
              <p class="mt-2 text-sm leading-6 text-[var(--muted)]">
                Un, yog', ichimliklar, shirinliklar va kundalik ro‘zg‘or mahsulotlari bir joyda.
              </p>
            </div>

            <div class="rounded-3xl bg-[var(--surface-strong)] p-4">
              <p class="text-sm text-[var(--muted)]">2-qadam</p>
              <p class="mt-1 text-lg font-bold">Telegram guruhga o'ting</p>
              <p class="mt-2 text-sm leading-6 text-[var(--muted)]">
                Guruhda mahsulot nomi, miqdori va manzilni yozib qoldirasiz.
              </p>
            </div>

            <div class="rounded-3xl bg-[var(--text)] p-4 text-white">
              <p class="text-sm text-white/70">3-qadam</p>
              <p class="mt-1 text-lg font-bold">Operator tasdiqlaydi</p>
              <p class="mt-2 text-sm leading-6 text-white/80">
                Buyurtma tasdiqlanadi va dostavka haqida tez javob beriladi.
              </p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="panel p-5"
          >
            <p class="text-2xl font-black text-[var(--brand)]">{{ stat.value }}</p>
            <p class="mt-2 text-sm leading-6 text-[var(--muted)]">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
