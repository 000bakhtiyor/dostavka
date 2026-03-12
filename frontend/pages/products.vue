<script setup lang="ts">
import { computed, ref } from 'vue'
import { phoneDisplay, phoneNumber, telegramGroupHandle, telegramGroupUrl } from '~/data/contact'
import { productCategories } from '~/data/products'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl

const searchQuery = ref('')
const selectedCategory = ref<'Barchasi' | string>('Barchasi')
const draftItems = ref<Record<string, number>>({})
const copyFeedback = ref('')

const categoryOptions = ['Barchasi', ...productCategories.map((category) => category.name)]

const totalProducts = productCategories.reduce((count, category) => count + category.items.length, 0)

const quickStats = [
  { label: 'Kategoriya', value: `${productCategories.length} ta` },
  { label: 'Asosiy mahsulot', value: `${totalProducts} ta` },
  { label: 'Tez aloqa', value: telegramGroupHandle }
]

const catalogLockMessage = 'Mahsulotlar vaqtincha yopilgan'
const catalogLockDetail = 'Backend ulanmaguncha katalog productionda blur holatda turadi.'

const filteredCategories = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return productCategories
    .filter((category) => selectedCategory.value === 'Barchasi' || category.name === selectedCategory.value)
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        if (!query) {
          return true
        }

        const searchableText = `${category.name} ${category.description} ${item.name} ${item.price} ${item.unit} ${item.badge ?? ''}`.toLowerCase()
        return searchableText.includes(query)
      })
    }))
    .filter((category) => category.items.length > 0)
})

const draftEntries = computed(() =>
  productCategories
    .flatMap((category) => category.items)
    .filter((item) => (draftItems.value[item.name] ?? 0) > 0)
    .map((item) => ({
      ...item,
      quantity: draftItems.value[item.name]
    }))
)

const totalDraftQuantity = computed(() =>
  draftEntries.value.reduce((sum, item) => sum + item.quantity, 0)
)

const draftMessage = computed(() => {
  if (!draftEntries.value.length) {
    return ''
  }

  const lines = draftEntries.value.map((item, index) => `${index + 1}. ${item.name} - ${item.quantity} x ${item.unit}`)

  return [
    "Assalomu alaykum, buyurtma qoldiraman:",
    ...lines,
    '',
    'Manzil: ',
    'Telefon: '
  ].join('\n')
})

const telegramShareUrl = computed(() => {
  const message = encodeURIComponent(draftMessage.value || "Assalomu alaykum, buyurtma bermoqchiman.")
  const shareUrl = encodeURIComponent(`${siteUrl}/products`)
  return `https://t.me/share/url?url=${shareUrl}&text=${message}`
})

function addToDraft(itemName: string) {
  draftItems.value = {
    ...draftItems.value,
    [itemName]: (draftItems.value[itemName] ?? 0) + 1
  }
}

function updateDraft(itemName: string, value: string) {
  const quantity = Number(value)

  if (!Number.isFinite(quantity) || quantity <= 0) {
    const nextItems = { ...draftItems.value }
    delete nextItems[itemName]
    draftItems.value = nextItems
    return
  }

  draftItems.value = {
    ...draftItems.value,
    [itemName]: Math.min(99, Math.floor(quantity))
  }
}

function clearDraft() {
  draftItems.value = {}
}

async function copyDraftMessage() {
  if (!draftMessage.value || !import.meta.client) {
    return
  }

  await navigator.clipboard.writeText(draftMessage.value)
  copyFeedback.value = "Buyurtma matni nusxalandi"

  window.setTimeout(() => {
    copyFeedback.value = ''
  }, 2200)
}

useSeoMeta({
  title: 'Mahsulotlar | Lagandi Shop',
  description:
    "Asosiy mahsulotlar narxini ko'ring va @ochiq_savdo_uz Telegram guruhiga o'tib buyurtma yozing.",
  ogTitle: 'Mahsulotlar | Lagandi Shop',
  ogDescription:
    "Asosiy mahsulotlar narxini ko'ring va @ochiq_savdo_uz Telegram guruhiga o'tib buyurtma yozing.",
  ogUrl: `${siteUrl}/products`,
  ogImage: `${siteUrl}/og-cover.svg`,
  twitterTitle: 'Mahsulotlar | Lagandi Shop',
  twitterDescription:
    "Asosiy mahsulotlar narxini ko'ring va @ochiq_savdo_uz Telegram guruhiga o'tib buyurtma yozing.",
  twitterImage: `${siteUrl}/og-cover.svg`
})
</script>

<template>
  <main>
    <AppHeader />

    <section class="shell pb-8 pt-8 sm:pb-10 sm:pt-10">
      <div class="panel p-5 sm:p-10">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-3xl space-y-5">
            <p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Telegramga olib kiruvchi katalog</p>
            <h1 class="mt-5 text-3xl font-black leading-tight sm:text-5xl">
              Mahsulotni tanlang,
              <span class="text-[var(--brand)]">Telegram guruhga o'ting</span>
              va buyurtmani yozing
            </h1>
            <p class="mt-4 max-w-2xl text-[15px] leading-7 text-[var(--muted)] sm:mt-5 sm:text-lg">
              Backend hali ulanmagan, shu sabab mahsulot kartalari productionda yopiq ko'rinishda turadi.
              Integratsiya tayyor bo'lgach, katalog yana ochiladi.
            </p>

            <div class="grid gap-3 sm:grid-cols-3">
              <div
                v-for="stat in quickStats"
                :key="stat.label"
                class="rounded-[22px] border border-[var(--line)] bg-white/70 p-4"
              >
                <p class="text-sm text-[var(--muted)]">{{ stat.label }}</p>
                <p class="mt-2 text-lg font-black text-[var(--text)]">{{ stat.value }}</p>
              </div>
            </div>
          </div>

          <div class="rounded-[24px] border border-[var(--line)] bg-white/70 p-5 text-sm leading-7 text-[var(--muted)]">
            <p class="font-bold text-[var(--text)]">Asosiy CTA</p>
            <p class="mt-2">Mahsulot nomi va miqdorini guruhga yozing, operator tez javob beradi.</p>
            <a
              :href="telegramGroupUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-4 inline-flex w-full justify-center rounded-full bg-[var(--brand)] px-4 py-3 font-semibold text-white sm:w-auto sm:py-2"
            >
              {{ telegramGroupHandle }} ga o'tish
            </a>
          </div>
        </div>

        <div class="mt-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <label class="space-y-2">
            <span class="text-sm font-bold text-[var(--text)]">Mahsulot qidirish</span>
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Masalan: un, yog', tuxum"
              class="field-input"
            >
          </label>

          <div>
            <p class="text-sm font-bold text-[var(--text)]">Kategoriya bo'yicha ko'rish</p>
            <div class="mt-2 flex flex-wrap gap-2">
              <button
                v-for="option in categoryOptions"
                :key="option"
                type="button"
                class="filter-chip"
                :class="{ 'filter-chip-active': selectedCategory === option }"
                @click="selectedCategory = option"
              >
                {{ option }}
              </button>
            </div>
          </div>
        </div>

        <div class="mt-6 rounded-[24px] border border-dashed border-[var(--line)] bg-white/70 p-4 text-sm leading-7 text-[var(--muted)]">
          <p class="font-bold text-[var(--text)]">{{ catalogLockMessage }}</p>
          <p class="mt-1">{{ catalogLockDetail }}</p>
        </div>
      </div>
    </section>

    <section class="shell pb-16 sm:pb-20">
      <div class="grid gap-6 xl:grid-cols-[1.2fr_0.8fr] xl:items-start">
        <div class="grid gap-6">
          <div
            v-if="!filteredCategories.length"
            class="panel p-6 sm:p-8"
          >
            <p class="text-xl font-bold">Mos mahsulot topilmadi</p>
            <p class="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-base">
              So'rovni qisqartirib ko'ring yoki boshqa kategoriyani tanlang. Kerakli mahsulot bo'lmasa,
              baribir Telegram guruhga yozib so'rashingiz mumkin.
            </p>
            <a
              :href="telegramGroupUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-5 inline-flex rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-bold text-white"
            >
              Telegramda so'rash
            </a>
          </div>

        <article
          v-for="category in filteredCategories"
          :key="category.name"
          class="panel p-6 sm:p-8"
        >
          <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 class="text-2xl font-bold sm:text-3xl">{{ category.name }}</h2>
              <p class="mt-2 text-sm leading-7 text-[var(--muted)] sm:text-base">
                {{ category.description }}
              </p>
            </div>
            <p class="text-sm font-medium text-[var(--brand-dark)]">
              {{ category.items.length }} ta asosiy mahsulot
            </p>
          </div>

          <div class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div
              v-for="item in category.items"
              :key="item.name"
              class="catalog-card-lock rounded-[24px] border border-[var(--line)] bg-[var(--surface-strong)] p-4 sm:p-5"
            >
              <div class="catalog-card-lock__content">
                <div class="product-thumb" :class="item.imageClass">
                  <span class="relative z-10 rounded-full bg-white/85 px-3 py-1 text-xs font-black tracking-[0.2em] text-[var(--text)]">
                    {{ item.imageLabel }}
                  </span>
                </div>
                <div class="flex items-start justify-between gap-3">
                  <p class="mt-4 text-lg font-bold">{{ item.name }}</p>
                  <span
                    v-if="item.badge"
                    class="mt-4 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]"
                  >
                    {{ item.badge }}
                  </span>
                </div>
                <p class="mt-4 text-2xl font-black text-[var(--brand)]">{{ item.price }}</p>
                <p class="mt-1 text-sm text-[var(--muted)]">{{ item.unit }}</p>
                <p class="mt-3 text-sm leading-6 text-[var(--muted)]">
                  Guruhga kirib "{{ item.name }}" deb yozing, operator narx va dostavkani tasdiqlaydi.
                </p>
                <div class="mt-5 flex flex-col gap-3">
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    class="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-white"
                  >
                    Vaqtincha yopiq
                  </button>
                  <a
                    :href="telegramGroupUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[var(--line)] bg-white px-4 py-3 text-sm font-semibold text-[var(--text)]"
                  >
                    Telegram guruhga o'tish
                  </a>
                </div>
              </div>
              <div class="catalog-card-lock__overlay">
                <p class="catalog-card-lock__title">{{ catalogLockMessage }}</p>
                <p class="catalog-card-lock__detail">{{ catalogLockDetail }}</p>
              </div>
            </div>
          </div>
        </article>
        </div>

        <aside class="panel p-6 sm:p-8 xl:sticky xl:top-28">
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="pill bg-white/80 text-[var(--brand-dark)]">Buyurtma ro'yxati</p>
              <h2 class="mt-4 text-2xl font-black">Yuborishga tayyor matn</h2>
            </div>
            <button
              v-if="draftEntries.length"
              type="button"
              class="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--muted)]"
              @click="clearDraft"
            >
              Tozalash
            </button>
          </div>

          <p class="mt-4 text-sm leading-7 text-[var(--muted)]">
            Bir nechta mahsulotni yig'ib oling, keyin matnni nusxalab Telegramga yuboring yoki Telegram share orqali jo'nating.
          </p>

          <div class="mt-6 rounded-[24px] border border-[var(--line)] bg-white/70 p-4">
            <p class="text-sm text-[var(--muted)]">Jami pozitsiya</p>
            <p class="mt-2 text-3xl font-black text-[var(--brand)]">{{ totalDraftQuantity }}</p>
          </div>

          <div
            v-if="draftEntries.length"
            class="mt-6 space-y-3"
          >
            <article
              v-for="entry in draftEntries"
              :key="entry.name"
              class="rounded-[22px] border border-[var(--line)] bg-white/70 p-4"
            >
              <div class="flex items-start justify-between gap-3">
                <div>
                  <p class="font-bold">{{ entry.name }}</p>
                  <p class="mt-1 text-sm text-[var(--muted)]">{{ entry.price }} / {{ entry.unit }}</p>
                </div>
                <input
                  :value="entry.quantity"
                  type="number"
                  min="1"
                  max="99"
                  class="field-input w-20 px-3 py-2 text-center"
                  @input="updateDraft(entry.name, ($event.target as HTMLInputElement).value)"
                >
              </div>
            </article>

            <div class="rounded-[24px] border border-dashed border-[var(--line)] bg-[var(--surface-strong)] p-4">
              <p class="text-sm font-bold text-[var(--text)]">Tayyor matn</p>
              <pre class="mt-3 whitespace-pre-wrap font-inherit text-sm leading-7 text-[var(--muted)]">{{ draftMessage }}</pre>
            </div>

            <p
              v-if="copyFeedback"
              class="text-sm font-semibold text-[var(--accent)]"
            >
              {{ copyFeedback }}
            </p>

            <div class="flex flex-col gap-3">
              <button
                type="button"
                class="rounded-full bg-[var(--text)] px-5 py-3 text-sm font-bold text-white"
                @click="copyDraftMessage"
              >
                Matnni nusxalash
              </button>
              <a
                :href="telegramShareUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="rounded-full bg-[var(--brand)] px-5 py-3 text-center text-sm font-bold text-white"
              >
                Telegram share orqali yuborish
              </a>
              <a
                :href="telegramGroupUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="rounded-full border border-[var(--line)] bg-white px-5 py-3 text-center text-sm font-bold text-[var(--text)]"
              >
                Guruhni alohida ochish
              </a>
            </div>
          </div>

          <div
            v-else
            class="mt-6 rounded-[24px] border border-dashed border-[var(--line)] bg-white/60 p-5"
          >
            <p class="text-lg font-bold">Ro'yxat vaqtincha faol emas</p>
            <p class="mt-2 text-sm leading-7 text-[var(--muted)]">
              Mock ma'lumotlar blur qilingan. Backend ulangach buyurtma ro'yxati yana ishlaydi.
            </p>
          </div>
        </aside>
      </div>
    </section>

    <section class="shell pb-10">
      <div class="panel p-6 sm:p-8">
        <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div class="max-w-2xl">
            <p class="text-xl font-bold">Mahsulotni topdingizmi? Endi guruhga o'ting.</p>
            <p class="mt-2 text-sm leading-7 text-[var(--muted)] sm:text-base">
              Odamlarni ilova ichida ushlab qolish shart emas. Eng tez yo'l: katalogdan keyin Telegramga yuborish.
            </p>
          </div>
          <div class="flex flex-col gap-3 sm:flex-row">
            <a
              :href="telegramGroupUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-full bg-[var(--brand)] px-6 py-3 text-center text-sm font-bold text-white"
            >
              {{ telegramGroupHandle }} ga kirish
            </a>
            <a
              :href="`tel:${phoneNumber}`"
              class="rounded-full border border-[var(--line)] bg-white px-6 py-3 text-center text-sm font-bold text-[var(--text)]"
            >
              {{ phoneDisplay }}
            </a>
          </div>
        </div>
      </div>
    </section>
    <MobileActionBar />
  </main>
</template>
