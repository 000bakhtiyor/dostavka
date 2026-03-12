<script setup lang="ts">
const steps = [
  {
    title: '1. Mijoz saytga kiradi',
    text: "Eng ko'p olinadigan mahsulotlar va dostavka shartlari bir qarashda ko'rinadi."
  },
  {
    title: '2. Buyurtma yuboradi',
    text: "Telefon, Telegram yoki tugma orqali buyurtma ma'lumoti yuboriladi."
  },
  {
    title: '3. Do‘kon tasdiqlaydi',
    text: "Narx, mavjudlik va yetkazish vaqti operator yoki do'kon egasi tomonidan tasdiqlanadi."
  },
  {
    title: '4. Yetkazib beriladi',
    text: "Kuryer buyurtmani manzilga olib boradi va to'lov joyida yoki oldindan amalga oshiriladi."
  }
]
</script>

<template>
  <section id="qanday-ishlaydi" class="shell py-10 sm:py-14">
    <div class="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div class="panel p-7 sm:p-10">
        <p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Qanday ishlaydi</p>
        <h2 class="section-title mt-5">Texnik jihatdan yengil, biznes tomondan foydali oqim.</h2>
        <p class="section-copy">
          Birinchi versiyada murakkab to'lov tizimi yoki katta admin panel shart emas. Muhimi,
          buyurtmani tez qabul qilish va dostavkani boshqarish.
        </p>
      </div>

      <div class="grid gap-4">
        <article
          v-for="step in steps"
          :key="step.title"
          class="panel p-5 sm:p-6"
        >
          <p class="text-lg font-bold">{{ step.title }}</p>
          <p class="mt-2 text-sm leading-7 text-[var(--muted)]">{{ step.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
