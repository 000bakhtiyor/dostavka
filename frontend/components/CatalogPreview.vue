<script setup lang="ts">
import { productCategories } from '~/data/products'
</script>

<template>
  <section id="mahsulotlar" class="shell py-10 sm:py-14">
    <div class="panel p-7 sm:p-10">
      <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-2xl">
          <p class="pill bg-white/80 text-[var(--brand-dark)]">Mahsulot bloklari</p>
          <h2 class="section-title mt-5">Do'kondagi eng kerakli kategoriyalarni oldinga olib chiqish kerak.</h2>
        </div>

        <p class="max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base">
          Bu yerda to'liq marketplace emas, balki mijoz eng ko'p qidiradigan mahsulotlarni tez topadigan
          soddalashtirilgan katalog ko'rsatiladi.
        </p>
      </div>

      <div class="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="category in productCategories"
          :key="category.name"
          class="catalog-card-lock rounded-[24px] border border-[var(--line)] bg-[var(--surface-strong)] p-5"
        >
          <div class="catalog-card-lock__content">
            <p class="text-lg font-bold">{{ category.name }}</p>
            <p class="mt-3 text-sm leading-7 text-[var(--muted)]">
              {{ category.items.map((item) => item.name).join(', ') }}
            </p>
          </div>
          <div class="catalog-card-lock__overlay">
            <p class="catalog-card-lock__title">Mahsulotlar yopiq</p>
            <p class="catalog-card-lock__detail">Productionda mock katalog blur holatda turadi.</p>
          </div>
        </article>
      </div>

      <div class="mt-8">
        <NuxtLink
          to="/products"
          class="inline-flex rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--brand-dark)]"
        >
          Barcha mahsulotlarni ko‘rish
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
