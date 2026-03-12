<script setup lang="ts">
import { phoneDisplay, phoneNumber, telegramGroupHandle, telegramGroupUrl } from '~/data/contact'

const schedule = [
  { day: 'Dushanba - Juma', hours: '08:00 - 21:00', note: 'Asosiy buyurtma oqimi' },
  { day: 'Shanba', hours: '09:00 - 20:00', note: 'Kechki payt ham qabul qilinadi' },
  { day: 'Yakshanba', hours: '10:00 - 18:00', note: 'Faqat tezkor mahsulotlar' }
]

const coverage = [
  'Markaziy ko\'cha va unga yaqin mahallalar',
  'Maktab, poliklinika va bozor atrofi',
  'Oldindan yozilgan chekka manzillar'
]

const faqs = [
  {
    question: 'Minimal buyurtma bormi?',
    answer: "Yo'q. Lekin uzoq manzil bo'lsa operator yetkazish shartini oldindan aytadi."
  },
  {
    question: 'To\'lov qanday qilinadi?',
    answer: "Ko'p hollarda yetkazib berilganda qilinadi. Zarur bo'lsa oldindan o'tkazma ham kelishiladi."
  },
  {
    question: 'Saytda yo\'q mahsulotni ham so\'rasa bo\'ladimi?',
    answer: `Ha. ${telegramGroupHandle} guruhiga yozib mavjudligini tekshirtirish mumkin.`
  }
]
</script>

<template>
  <section id="hudud-va-vaqt" class="shell py-10 sm:py-14">
    <div class="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
      <div class="panel p-7 sm:p-10">
        <p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Dostavka ma'lumoti</p>
        <h2 class="section-title mt-5">Qachon ishlaymiz va qaysi hududlarga boramiz.</h2>
        <p class="section-copy">
          Telegramga o'tishdan oldin foydalanuvchi eng muhim savollarga shu yerning o'zida javob oladi:
          ish vaqti, qamrov hududi va buyurtma usuli.
        </p>

        <div class="mt-8 space-y-3">
          <article
            v-for="item in schedule"
            :key="item.day"
            class="rounded-[24px] border border-[var(--line)] bg-white/70 p-4"
          >
            <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p class="text-lg font-bold">{{ item.day }}</p>
                <p class="mt-1 text-sm text-[var(--muted)]">{{ item.note }}</p>
              </div>
              <p class="text-base font-black text-[var(--brand)]">{{ item.hours }}</p>
            </div>
          </article>
        </div>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            :href="telegramGroupUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-full bg-[var(--brand)] px-6 py-3 text-center text-sm font-bold text-white"
          >
            {{ telegramGroupHandle }} ga yozish
          </a>
          <a
            :href="`tel:${phoneNumber}`"
            class="rounded-full border border-[var(--line)] bg-white px-6 py-3 text-center text-sm font-bold text-[var(--text)]"
          >
            {{ phoneDisplay }}
          </a>
        </div>
      </div>

      <div class="grid gap-6">
        <div class="panel p-7 sm:p-10">
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-dark)]">Qamrov hududi</p>
          <div class="mt-5 grid gap-3">
            <div
              v-for="zone in coverage"
              :key="zone"
              class="rounded-[22px] border border-[var(--line)] bg-[var(--surface-strong)] p-4 text-sm leading-7 text-[var(--text)]"
            >
              {{ zone }}
            </div>
          </div>
        </div>

        <div class="panel p-7 sm:p-10">
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-dark)]">Ko'p so'raladigan savollar</p>
          <div class="mt-5 grid gap-3">
            <article
              v-for="faq in faqs"
              :key="faq.question"
              class="rounded-[22px] border border-[var(--line)] bg-white/70 p-4"
            >
              <p class="text-lg font-bold">{{ faq.question }}</p>
              <p class="mt-2 text-sm leading-7 text-[var(--muted)]">{{ faq.answer }}</p>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
