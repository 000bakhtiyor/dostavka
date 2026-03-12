<script setup lang="ts">
import { phoneDisplay, phoneNumber, telegramGroupHandle } from '~/data/contact'
</script>

<template>
  <section id="boglanish" class="shell py-10 pb-16 sm:py-14 sm:pb-20">
    <div class="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <div class="panel p-7 sm:p-10">
        <p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Telegramga o'tish</p>
        <h2 class="section-title mt-5">Asosiy buyurtma oqimi Telegram guruh orqali ishlaydi.</h2>
        <p class="section-copy">
          Sayt odamni qiziqtiradi, Telegram guruh esa uni mijozga aylantiradi. Guruhda yangi mahsulot,
          narx yangilanishi va tez buyurtma yozish imkoniyati bo'ladi.
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <TelegramOpenButton
            :label="`${telegramGroupHandle} ga kirish`"
            class="rounded-full bg-[var(--brand)] px-6 py-3 text-center text-sm font-bold text-white"
          >
          </TelegramOpenButton>
          <a
            :href="`tel:${phoneNumber}`"
            class="rounded-full bg-[var(--text)] px-6 py-3 text-center text-sm font-bold text-white"
          >
            {{ phoneDisplay }}
          </a>
        </div>
      </div>

      <div class="panel p-7 sm:p-10">
        <div class="space-y-5">
          <div class="rounded-[22px] border border-[var(--line)] bg-[var(--surface-strong)] p-4">
            <p class="text-sm uppercase tracking-[0.18em] text-[var(--muted)]">Tez kirish</p>
            <p class="mt-2 text-lg font-bold">{{ telegramGroupHandle }}</p>
            <p class="mt-2 text-sm leading-7 text-[var(--muted)]">
              Telegram ilova bor bo'lsa to'g'ridan-to'g'ri ochiladi, bo'lmasa web versiya ochiladi.
            </p>
          </div>

          <div>
            <p class="text-sm uppercase tracking-[0.18em] text-[var(--muted)]">Telegram foydasi</p>
            <p class="mt-2 text-lg font-bold">Mijozlar guruhga kirib doimiy kuzatib boradi</p>
          </div>

          <div>
            <p class="text-sm uppercase tracking-[0.18em] text-[var(--muted)]">Kontent rejasi</p>
            <p class="mt-2 text-lg font-bold">Yangi mahsulot, aksiya va narxlarni guruhda chiqarish</p>
          </div>

          <div>
            <p class="text-sm uppercase tracking-[0.18em] text-[var(--muted)]">Qo'shimcha aloqa</p>
            <p class="mt-2 text-lg font-bold">{{ phoneDisplay }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
