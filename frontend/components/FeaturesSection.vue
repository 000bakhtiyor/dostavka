<script setup lang="ts">
const features = [
  {
    title: 'Mahsulot katalogi',
    text: "Asosiy mahsulotlarni kategoriyalar bo'yicha ko'rsatish: oziq-ovqat, ichimlik, uy-ro'zg'or."
  },
  {
    title: 'Oddiy buyurtma oqimi',
    text: "Murakkab checkout emas, balki qishloq foydalanuvchisi uchun sodda aloqa va tasdiqlash jarayoni."
  },
  {
    title: 'Hududiy dostavka',
    text: "Qaysi mahallalarga xizmat ko'rsatilishi va yetkazish vaqti aniq ko'rsatiladi."
  },
  {
    title: "Ishonch uyg'otuvchi dizayn",
    text: "Do'kon egasi, ish vaqti, telefon raqam va tez javob berish usullari birinchi ekranning o'zida."
  }
]
</script>

<template>
  <section id="imkoniyatlar" class="shell py-10 sm:py-14">
    <div class="panel p-7 sm:p-10">
      <div class="max-w-3xl">
        <p class="pill bg-white/80 text-[var(--brand-dark)]">Asosiy imkoniyatlar</p>
        <h2 class="section-title mt-5">Sayt birinchi navbatda sotish emas, tez xizmat ko'rsatish uchun ishlaydi.</h2>
        <p class="section-copy">
          Dizayn qishloq mijoziga tushunarli bo'lishi, buyurtma berishni tezlashtirishi va do'konga
          telefon orqali keladigan tartibsiz so'rovlarni bitta tartibli oqimga aylantirishi kerak.
        </p>
      </div>

      <div class="mt-8 grid gap-4 md:grid-cols-2">
        <article
          v-for="feature in features"
          :key="feature.title"
          class="rounded-[24px] border border-[var(--line)] bg-white/70 p-5"
        >
          <p class="text-xl font-bold">{{ feature.title }}</p>
          <p class="mt-3 text-sm leading-7 text-[var(--muted)]">{{ feature.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
