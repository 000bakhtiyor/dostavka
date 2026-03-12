<script setup lang="ts">
const mapEmbedUrl = 'https://maps.google.com/maps?q=38.869666,65.62472&z=18&output=embed'
const directionsUrl = 'https://www.google.com/maps/place/Lagandi+Xususiy+Firmasi/@38.8696973,65.6248138,17.54z/data=!4m6!3m5!1s0x3f4ebb596b790e11:0xf5ddd4a858078065!8m2!3d38.869666!4d65.62472!16s%2Fg%2F11sr2q4p0k?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MDMwOS4wIKXMDSoASAFQAw%3D%3D'

const locationFacts = [
  { label: 'Viloyat', value: 'Qashqadaryo' },
  { label: 'Shahar', value: 'Qarshi' },
  { label: 'Do\'kon', value: 'Lagandi Xususiy Firmasi' }
]

</script>

<template>
  <section id="manzil" class="shell py-10 sm:py-14">
    <div class="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div class="panel p-7 sm:p-10">
        <p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Do'kon manzili</p>
        <h2 class="section-title mt-5">Lagandi Shop xaritada ham aniq ko'rinadi.</h2>
        <p class="section-copy">
          Buyurtma Telegram orqali olinadi, lekin manzil ham bosh sahifada ochiq ko'rinishi kerak.
          Asosiy nuqta: Qashqadaryo viloyati, Qarshi hududidagi Lagandi Xususiy Firmasi.
        </p>

        <div class="mt-8 grid gap-3">
          <article
            v-for="fact in locationFacts"
            :key="fact.label"
            class="rounded-[22px] border border-[var(--line)] bg-white/70 p-4"
          >
            <p class="text-sm uppercase tracking-[0.16em] text-[var(--muted)]">{{ fact.label }}</p>
            <p class="mt-2 text-lg font-black text-[var(--text)]">{{ fact.value }}</p>
          </article>
        </div>

        <div class="mt-8 rounded-[24px] border border-[var(--line)] bg-[var(--surface-strong)] p-5">
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-dark)]">Mo'ljal</p>
          <p class="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-base">
            Xarita bloki foydalanuvchiga do'konning qayerda ekanini tez ko'rsatadi. Yetkazib berish
            yoki olib ketish bo'yicha gaplashganda shu nuqta asosiy orientir bo'ladi.
          </p>
        </div>

        <a
          :href="directionsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-8 inline-flex rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white"
        >
          Google Maps'da ochish
        </a>
      </div>

      <div class="panel overflow-hidden p-3 sm:p-4">
        <iframe
          title="Lagandi Shop manzili xaritada"
          :src="mapEmbedUrl"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          class="h-[320px] w-full rounded-[24px] border-0 sm:h-[420px]"
        />
      </div>
    </div>
  </section>
</template>
