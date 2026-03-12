globalThis.__timing__.logStart('Load chunks/build/products-CXdCzrC7');import { _ as __nuxt_component_0, a as telegramGroupHandle, t as telegramGroupUrl, p as phoneNumber, d as phoneDisplay, b as __nuxt_component_1 } from './MobileActionBar-DNXekVCh.mjs';
import { defineComponent, ref, computed, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrRenderClass } from 'vue/server-renderer';
import { p as productCategories } from './products-BC6boJ1i.mjs';
import { u as useRuntimeConfig } from './server.mjs';
import { u as useSeoMeta } from './composables-D8gkWTi5.mjs';
import './nuxt-link-CG5DvWjI.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';
import 'vue-router';

const catalogLockMessage = "Mahsulotlar vaqtincha yopilgan";
const catalogLockDetail = "Backend ulanmaguncha katalog productionda blur holatda turadi.";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "products",
  __ssrInlineRender: true,
  setup(__props) {
    const config = useRuntimeConfig();
    const siteUrl = config.public.siteUrl;
    const searchQuery = ref("");
    const selectedCategory = ref("Barchasi");
    const draftItems = ref({});
    const copyFeedback = ref("");
    const categoryOptions = ["Barchasi", ...productCategories.map((category) => category.name)];
    const totalProducts = productCategories.reduce((count, category) => count + category.items.length, 0);
    const quickStats = [
      { label: "Kategoriya", value: `${productCategories.length} ta` },
      { label: "Asosiy mahsulot", value: `${totalProducts} ta` },
      { label: "Tez aloqa", value: telegramGroupHandle }
    ];
    const filteredCategories = computed(() => {
      const query = searchQuery.value.trim().toLowerCase();
      return productCategories.filter((category) => selectedCategory.value === "Barchasi" || category.name === selectedCategory.value).map((category) => ({
        ...category,
        items: category.items.filter((item) => {
          if (!query) {
            return true;
          }
          const searchableText = `${category.name} ${category.description} ${item.name} ${item.price} ${item.unit} ${item.badge ?? ""}`.toLowerCase();
          return searchableText.includes(query);
        })
      })).filter((category) => category.items.length > 0);
    });
    const draftEntries = computed(
      () => productCategories.flatMap((category) => category.items).filter((item) => (draftItems.value[item.name] ?? 0) > 0).map((item) => ({
        ...item,
        quantity: draftItems.value[item.name]
      }))
    );
    const totalDraftQuantity = computed(
      () => draftEntries.value.reduce((sum, item) => sum + item.quantity, 0)
    );
    const draftMessage = computed(() => {
      if (!draftEntries.value.length) {
        return "";
      }
      const lines = draftEntries.value.map((item, index) => `${index + 1}. ${item.name} - ${item.quantity} x ${item.unit}`);
      return [
        "Assalomu alaykum, buyurtma qoldiraman:",
        ...lines,
        "",
        "Manzil: ",
        "Telefon: "
      ].join("\n");
    });
    const telegramShareUrl = computed(() => {
      const message = encodeURIComponent(draftMessage.value || "Assalomu alaykum, buyurtma bermoqchiman.");
      const shareUrl = encodeURIComponent(`${siteUrl}/products`);
      return `https://t.me/share/url?url=${shareUrl}&text=${message}`;
    });
    useSeoMeta({
      title: "Mahsulotlar | Lagandi Shop",
      description: "Asosiy mahsulotlar narxini ko'ring va @ochiq_savdo_uz Telegram guruhiga o'tib buyurtma yozing.",
      ogTitle: "Mahsulotlar | Lagandi Shop",
      ogDescription: "Asosiy mahsulotlar narxini ko'ring va @ochiq_savdo_uz Telegram guruhiga o'tib buyurtma yozing.",
      ogUrl: `${siteUrl}/products`,
      ogImage: `${siteUrl}/og-cover.svg`,
      twitterTitle: "Mahsulotlar | Lagandi Shop",
      twitterDescription: "Asosiy mahsulotlar narxini ko'ring va @ochiq_savdo_uz Telegram guruhiga o'tib buyurtma yozing.",
      twitterImage: `${siteUrl}/og-cover.svg`
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppHeader = __nuxt_component_0;
      const _component_MobileActionBar = __nuxt_component_1;
      _push(`<main${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_AppHeader, null, null, _parent));
      _push(`<section class="shell pb-8 pt-8 sm:pb-10 sm:pt-10"><div class="panel p-5 sm:p-10"><div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"><div class="max-w-3xl space-y-5"><p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Telegramga olib kiruvchi katalog</p><h1 class="mt-5 text-3xl font-black leading-tight sm:text-5xl"> Mahsulotni tanlang, <span class="text-[var(--brand)]">Telegram guruhga o&#39;ting</span> va buyurtmani yozing </h1><p class="mt-4 max-w-2xl text-[15px] leading-7 text-[var(--muted)] sm:mt-5 sm:text-lg"> Backend hali ulanmagan, shu sabab mahsulot kartalari productionda yopiq ko&#39;rinishda turadi. Integratsiya tayyor bo&#39;lgach, katalog yana ochiladi. </p><div class="grid gap-3 sm:grid-cols-3"><!--[-->`);
      ssrRenderList(quickStats, (stat) => {
        _push(`<div class="rounded-[22px] border border-[var(--line)] bg-white/70 p-4"><p class="text-sm text-[var(--muted)]">${ssrInterpolate(stat.label)}</p><p class="mt-2 text-lg font-black text-[var(--text)]">${ssrInterpolate(stat.value)}</p></div>`);
      });
      _push(`<!--]--></div></div><div class="rounded-[24px] border border-[var(--line)] bg-white/70 p-5 text-sm leading-7 text-[var(--muted)]"><p class="font-bold text-[var(--text)]">Asosiy CTA</p><p class="mt-2">Mahsulot nomi va miqdorini guruhga yozing, operator tez javob beradi.</p><a${ssrRenderAttr("href", unref(telegramGroupUrl))} target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex w-full justify-center rounded-full bg-[var(--brand)] px-4 py-3 font-semibold text-white sm:w-auto sm:py-2">${ssrInterpolate(unref(telegramGroupHandle))} ga o&#39;tish </a></div></div><div class="mt-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]"><label class="space-y-2"><span class="text-sm font-bold text-[var(--text)]">Mahsulot qidirish</span><input${ssrRenderAttr("value", searchQuery.value)} type="search" placeholder="Masalan: un, yog&#39;, tuxum" class="field-input"></label><div><p class="text-sm font-bold text-[var(--text)]">Kategoriya bo&#39;yicha ko&#39;rish</p><div class="mt-2 flex flex-wrap gap-2"><!--[-->`);
      ssrRenderList(categoryOptions, (option) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "filter-chip-active": selectedCategory.value === option }, "filter-chip"])}">${ssrInterpolate(option)}</button>`);
      });
      _push(`<!--]--></div></div></div><div class="mt-6 rounded-[24px] border border-dashed border-[var(--line)] bg-white/70 p-4 text-sm leading-7 text-[var(--muted)]"><p class="font-bold text-[var(--text)]">${ssrInterpolate(catalogLockMessage)}</p><p class="mt-1">${ssrInterpolate(catalogLockDetail)}</p></div></div></section><section class="shell pb-16 sm:pb-20"><div class="grid gap-6 xl:grid-cols-[1.2fr_0.8fr] xl:items-start"><div class="grid gap-6">`);
      if (!filteredCategories.value.length) {
        _push(`<div class="panel p-6 sm:p-8"><p class="text-xl font-bold">Mos mahsulot topilmadi</p><p class="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-base"> So&#39;rovni qisqartirib ko&#39;ring yoki boshqa kategoriyani tanlang. Kerakli mahsulot bo&#39;lmasa, baribir Telegram guruhga yozib so&#39;rashingiz mumkin. </p><a${ssrRenderAttr("href", unref(telegramGroupUrl))} target="_blank" rel="noopener noreferrer" class="mt-5 inline-flex rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-bold text-white"> Telegramda so&#39;rash </a></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(filteredCategories.value, (category) => {
        _push(`<article class="panel p-6 sm:p-8"><div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><h2 class="text-2xl font-bold sm:text-3xl">${ssrInterpolate(category.name)}</h2><p class="mt-2 text-sm leading-7 text-[var(--muted)] sm:text-base">${ssrInterpolate(category.description)}</p></div><p class="text-sm font-medium text-[var(--brand-dark)]">${ssrInterpolate(category.items.length)} ta asosiy mahsulot </p></div><div class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><!--[-->`);
        ssrRenderList(category.items, (item) => {
          _push(`<div class="catalog-card-lock rounded-[24px] border border-[var(--line)] bg-[var(--surface-strong)] p-4 sm:p-5"><div class="catalog-card-lock__content"><div class="${ssrRenderClass([item.imageClass, "product-thumb"])}"><span class="relative z-10 rounded-full bg-white/85 px-3 py-1 text-xs font-black tracking-[0.2em] text-[var(--text)]">${ssrInterpolate(item.imageLabel)}</span></div><div class="flex items-start justify-between gap-3"><p class="mt-4 text-lg font-bold">${ssrInterpolate(item.name)}</p>`);
          if (item.badge) {
            _push(`<span class="mt-4 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">${ssrInterpolate(item.badge)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><p class="mt-4 text-2xl font-black text-[var(--brand)]">${ssrInterpolate(item.price)}</p><p class="mt-1 text-sm text-[var(--muted)]">${ssrInterpolate(item.unit)}</p><p class="mt-3 text-sm leading-6 text-[var(--muted)]"> Guruhga kirib &quot;${ssrInterpolate(item.name)}&quot; deb yozing, operator narx va dostavkani tasdiqlaydi. </p><div class="mt-5 flex flex-col gap-3"><button type="button" disabled aria-disabled="true" class="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-white"> Vaqtincha yopiq </button><a${ssrRenderAttr("href", unref(telegramGroupUrl))} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[var(--line)] bg-white px-4 py-3 text-sm font-semibold text-[var(--text)]"> Telegram guruhga o&#39;tish </a></div></div><div class="catalog-card-lock__overlay"><p class="catalog-card-lock__title">${ssrInterpolate(catalogLockMessage)}</p><p class="catalog-card-lock__detail">${ssrInterpolate(catalogLockDetail)}</p></div></div>`);
        });
        _push(`<!--]--></div></article>`);
      });
      _push(`<!--]--></div><aside class="panel p-6 sm:p-8 xl:sticky xl:top-28"><div class="flex items-start justify-between gap-3"><div><p class="pill bg-white/80 text-[var(--brand-dark)]">Buyurtma ro&#39;yxati</p><h2 class="mt-4 text-2xl font-black">Yuborishga tayyor matn</h2></div>`);
      if (draftEntries.value.length) {
        _push(`<button type="button" class="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--muted)]"> Tozalash </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><p class="mt-4 text-sm leading-7 text-[var(--muted)]"> Bir nechta mahsulotni yig&#39;ib oling, keyin matnni nusxalab Telegramga yuboring yoki Telegram share orqali jo&#39;nating. </p><div class="mt-6 rounded-[24px] border border-[var(--line)] bg-white/70 p-4"><p class="text-sm text-[var(--muted)]">Jami pozitsiya</p><p class="mt-2 text-3xl font-black text-[var(--brand)]">${ssrInterpolate(totalDraftQuantity.value)}</p></div>`);
      if (draftEntries.value.length) {
        _push(`<div class="mt-6 space-y-3"><!--[-->`);
        ssrRenderList(draftEntries.value, (entry) => {
          _push(`<article class="rounded-[22px] border border-[var(--line)] bg-white/70 p-4"><div class="flex items-start justify-between gap-3"><div><p class="font-bold">${ssrInterpolate(entry.name)}</p><p class="mt-1 text-sm text-[var(--muted)]">${ssrInterpolate(entry.price)} / ${ssrInterpolate(entry.unit)}</p></div><input${ssrRenderAttr("value", entry.quantity)} type="number" min="1" max="99" class="field-input w-20 px-3 py-2 text-center"></div></article>`);
        });
        _push(`<!--]--><div class="rounded-[24px] border border-dashed border-[var(--line)] bg-[var(--surface-strong)] p-4"><p class="text-sm font-bold text-[var(--text)]">Tayyor matn</p><pre class="mt-3 whitespace-pre-wrap font-inherit text-sm leading-7 text-[var(--muted)]">${ssrInterpolate(draftMessage.value)}</pre></div>`);
        if (copyFeedback.value) {
          _push(`<p class="text-sm font-semibold text-[var(--accent)]">${ssrInterpolate(copyFeedback.value)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex flex-col gap-3"><button type="button" class="rounded-full bg-[var(--text)] px-5 py-3 text-sm font-bold text-white"> Matnni nusxalash </button><a${ssrRenderAttr("href", telegramShareUrl.value)} target="_blank" rel="noopener noreferrer" class="rounded-full bg-[var(--brand)] px-5 py-3 text-center text-sm font-bold text-white"> Telegram share orqali yuborish </a><a${ssrRenderAttr("href", unref(telegramGroupUrl))} target="_blank" rel="noopener noreferrer" class="rounded-full border border-[var(--line)] bg-white px-5 py-3 text-center text-sm font-bold text-[var(--text)]"> Guruhni alohida ochish </a></div></div>`);
      } else {
        _push(`<div class="mt-6 rounded-[24px] border border-dashed border-[var(--line)] bg-white/60 p-5"><p class="text-lg font-bold">Ro&#39;yxat vaqtincha faol emas</p><p class="mt-2 text-sm leading-7 text-[var(--muted)]"> Mock ma&#39;lumotlar blur qilingan. Backend ulangach buyurtma ro&#39;yxati yana ishlaydi. </p></div>`);
      }
      _push(`</aside></div></section><section class="shell pb-10"><div class="panel p-6 sm:p-8"><div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><div class="max-w-2xl"><p class="text-xl font-bold">Mahsulotni topdingizmi? Endi guruhga o&#39;ting.</p><p class="mt-2 text-sm leading-7 text-[var(--muted)] sm:text-base"> Odamlarni ilova ichida ushlab qolish shart emas. Eng tez yo&#39;l: katalogdan keyin Telegramga yuborish. </p></div><div class="flex flex-col gap-3 sm:flex-row"><a${ssrRenderAttr("href", unref(telegramGroupUrl))} target="_blank" rel="noopener noreferrer" class="rounded-full bg-[var(--brand)] px-6 py-3 text-center text-sm font-bold text-white">${ssrInterpolate(unref(telegramGroupHandle))} ga kirish </a><a${ssrRenderAttr("href", `tel:${unref(phoneNumber)}`)} class="rounded-full border border-[var(--line)] bg-white px-6 py-3 text-center text-sm font-bold text-[var(--text)]">${ssrInterpolate(unref(phoneDisplay))}</a></div></div></div></section>`);
      _push(ssrRenderComponent(_component_MobileActionBar, null, null, _parent));
      _push(`</main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };;globalThis.__timing__.logEnd('Load chunks/build/products-CXdCzrC7');
//# sourceMappingURL=products-CXdCzrC7.mjs.map
