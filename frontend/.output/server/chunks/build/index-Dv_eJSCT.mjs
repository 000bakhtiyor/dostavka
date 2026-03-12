globalThis.__timing__.logStart('Load chunks/build/index-Dv_eJSCT');import { _ as __nuxt_component_0, b as __nuxt_component_1$1, a as telegramGroupHandle, c as __nuxt_component_0$1, t as telegramGroupUrl, p as phoneNumber, d as phoneDisplay } from './MobileActionBar-DNXekVCh.mjs';
import { _ as __nuxt_component_0$2 } from './nuxt-link-CG5DvWjI.mjs';
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { p as productCategories } from './products-BC6boJ1i.mjs';
import { n as newsItems } from './news-DhdSkZhd.mjs';
import { u as useRuntimeConfig } from './server.mjs';
import { u as useSeoMeta } from './composables-D8gkWTi5.mjs';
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

const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "HeroSection",
  __ssrInlineRender: true,
  setup(__props) {
    const highlights = [
      "Buyurtmalar Telegram guruhda tez qabul qilinadi",
      "Yangi mahsulot va narxlar bir joyda chiqadi",
      "Mahalliy va ishonchli assortiment"
    ];
    const mobileShortcuts = [
      { label: "Telegram guruh", href: telegramGroupUrl },
      { label: "Mahsulotlar", href: "/products" },
      { label: "Manzil", href: "/#manzil" }
    ];
    const stats = [
      { value: "500+", label: "kundalik kerakli mahsulot" },
      { value: "7/7", label: "hafta davomida buyurtma qabul qilish" },
      { value: "Lagandi", label: "asosiy xizmat nuqtasi" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_TelegramOpenButton = __nuxt_component_0$1;
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "shell pb-12 pt-8 sm:pb-16 sm:pt-10" }, _attrs))}><div class="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]"><div class="panel overflow-hidden p-5 sm:p-10"><span class="pill bg-[var(--accent-soft)] text-[var(--accent)]"> Lagandi Shop: Telegram guruhga olib kirish </span><h1 class="mt-5 max-w-3xl text-3xl font-black leading-tight sm:mt-6 sm:text-6xl"> Lagandi Shop&#39;da mahsulotlarni ko&#39;ring, <span class="text-[var(--brand)]">Telegram guruhga kiring</span> va buyurtmani oson yuboring. </h1><p class="mt-4 max-w-2xl text-[15px] leading-7 text-[var(--muted)] sm:mt-5 sm:text-lg"> Lagandi qishlog&#39;i va Qarshi atrofidagi mijozlar uchun eng qulay yo&#39;l shu: sayt orqali mahsulotlarni ko&#39;radi, keyin <strong>${ssrInterpolate(unref(telegramGroupHandle))}</strong> guruhiga o&#39;tib buyurtma qoldiradi. Shu yerda yangi kelgan mahsulotlar, narxlar va dostavka e&#39;lonlari ham beriladi. </p><div class="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">`);
      _push(ssrRenderComponent(_component_TelegramOpenButton, {
        label: "Telegram guruhga kirish",
        class: "rounded-full bg-[var(--brand)] px-6 py-4 text-center text-base font-bold text-white transition hover:bg-[var(--brand-dark)] sm:py-3 sm:text-sm"
      }, null, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "rounded-full border border-[var(--line)] bg-white/70 px-6 py-4 text-center text-base font-bold text-[var(--text)] transition hover:bg-white sm:py-3 sm:text-sm"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Mahsulotlarni ko&#39;rish `);
          } else {
            return [
              createTextVNode(" Mahsulotlarni ko'rish ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="mt-4 rounded-[24px] border border-[var(--line)] bg-white/70 p-4"><p class="text-sm font-bold text-[var(--text)]">Nega Telegram?</p><p class="mt-2 text-sm leading-6 text-[var(--muted)]"> Odamlar ilova o&#39;rnatmaydi, login qilmaydi. Bir bosishda guruhga kiradi, narxlarni ko&#39;radi va buyurtmani yozib yuboradi. </p></div><div class="mobile-nav-scroll mt-4 flex gap-2 pb-1 sm:hidden"><!--[-->`);
      ssrRenderList(mobileShortcuts, (shortcut) => {
        _push(`<a${ssrRenderAttr("href", shortcut.href)} class="shrink-0 rounded-full border border-[var(--line)] bg-white/80 px-4 py-3 text-sm font-semibold text-[var(--text)]"${ssrRenderAttr("target", shortcut.href.startsWith("http") ? "_blank" : void 0)}${ssrRenderAttr("rel", shortcut.href.startsWith("http") ? "noopener noreferrer" : void 0)}>${ssrInterpolate(shortcut.label)}</a>`);
      });
      _push(`<!--]--></div><ul class="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-3"><!--[-->`);
      ssrRenderList(highlights, (item) => {
        _push(`<li class="rounded-2xl border border-[var(--line)] bg-white/70 px-4 py-4 text-sm font-medium">${ssrInterpolate(item)}</li>`);
      });
      _push(`<!--]--></ul></div><div class="grid gap-6"><div class="panel p-5 sm:p-7"><p class="text-sm font-bold uppercase tracking-[0.2em] text-[var(--brand-dark)]"> Telegram orqali buyurtma </p><div class="mt-5 space-y-4"><div class="rounded-3xl bg-[var(--surface-strong)] p-4"><p class="text-sm text-[var(--muted)]">1-qadam</p><p class="mt-1 text-lg font-bold">Saytdan mahsulotni ko&#39;ring</p><p class="mt-2 text-sm leading-6 text-[var(--muted)]"> Un, yog&#39;, ichimliklar, shirinliklar va kundalik ro‘zg‘or mahsulotlari bir joyda. </p></div><div class="rounded-3xl bg-[var(--surface-strong)] p-4"><p class="text-sm text-[var(--muted)]">2-qadam</p><p class="mt-1 text-lg font-bold">Telegram guruhga o&#39;ting</p><p class="mt-2 text-sm leading-6 text-[var(--muted)]"> Guruhda mahsulot nomi, miqdori va manzilni yozib qoldirasiz. </p></div><div class="rounded-3xl bg-[var(--text)] p-4 text-white"><p class="text-sm text-white/70">3-qadam</p><p class="mt-1 text-lg font-bold">Operator tasdiqlaydi</p><p class="mt-2 text-sm leading-6 text-white/80"> Buyurtma tasdiqlanadi va dostavka haqida tez javob beriladi. </p></div></div></div><div class="grid grid-cols-1 gap-4 sm:grid-cols-3"><!--[-->`);
      ssrRenderList(stats, (stat) => {
        _push(`<div class="panel p-5"><p class="text-2xl font-black text-[var(--brand)]">${ssrInterpolate(stat.value)}</p><p class="mt-2 text-sm leading-6 text-[var(--muted)]">${ssrInterpolate(stat.label)}</p></div>`);
      });
      _push(`<!--]--></div></div></div></section>`);
    };
  }
});
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HeroSection.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const __nuxt_component_1 = Object.assign(_sfc_main$8, { __name: "HeroSection" });
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "FeaturesSection",
  __ssrInlineRender: true,
  setup(__props) {
    const features = [
      {
        title: "Mahsulot katalogi",
        text: "Asosiy mahsulotlarni kategoriyalar bo'yicha ko'rsatish: oziq-ovqat, ichimlik, uy-ro'zg'or."
      },
      {
        title: "Oddiy buyurtma oqimi",
        text: "Murakkab checkout emas, balki qishloq foydalanuvchisi uchun sodda aloqa va tasdiqlash jarayoni."
      },
      {
        title: "Hududiy dostavka",
        text: "Qaysi mahallalarga xizmat ko'rsatilishi va yetkazish vaqti aniq ko'rsatiladi."
      },
      {
        title: "Ishonch uyg'otuvchi dizayn",
        text: "Do'kon egasi, ish vaqti, telefon raqam va tez javob berish usullari birinchi ekranning o'zida."
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "imkoniyatlar",
        class: "shell py-10 sm:py-14"
      }, _attrs))}><div class="panel p-7 sm:p-10"><div class="max-w-3xl"><p class="pill bg-white/80 text-[var(--brand-dark)]">Asosiy imkoniyatlar</p><h2 class="section-title mt-5">Sayt birinchi navbatda sotish emas, tez xizmat ko&#39;rsatish uchun ishlaydi.</h2><p class="section-copy"> Dizayn qishloq mijoziga tushunarli bo&#39;lishi, buyurtma berishni tezlashtirishi va do&#39;konga telefon orqali keladigan tartibsiz so&#39;rovlarni bitta tartibli oqimga aylantirishi kerak. </p></div><div class="mt-8 grid gap-4 md:grid-cols-2"><!--[-->`);
      ssrRenderList(features, (feature) => {
        _push(`<article class="rounded-[24px] border border-[var(--line)] bg-white/70 p-5"><p class="text-xl font-bold">${ssrInterpolate(feature.title)}</p><p class="mt-3 text-sm leading-7 text-[var(--muted)]">${ssrInterpolate(feature.text)}</p></article>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/FeaturesSection.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main$7, { __name: "FeaturesSection" });
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "ProcessSection",
  __ssrInlineRender: true,
  setup(__props) {
    const steps = [
      {
        title: "1. Mijoz saytga kiradi",
        text: "Eng ko'p olinadigan mahsulotlar va dostavka shartlari bir qarashda ko'rinadi."
      },
      {
        title: "2. Buyurtma yuboradi",
        text: "Telefon, Telegram yoki tugma orqali buyurtma ma'lumoti yuboriladi."
      },
      {
        title: "3. Do‘kon tasdiqlaydi",
        text: "Narx, mavjudlik va yetkazish vaqti operator yoki do'kon egasi tomonidan tasdiqlanadi."
      },
      {
        title: "4. Yetkazib beriladi",
        text: "Kuryer buyurtmani manzilga olib boradi va to'lov joyida yoki oldindan amalga oshiriladi."
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "qanday-ishlaydi",
        class: "shell py-10 sm:py-14"
      }, _attrs))}><div class="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"><div class="panel p-7 sm:p-10"><p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Qanday ishlaydi</p><h2 class="section-title mt-5">Texnik jihatdan yengil, biznes tomondan foydali oqim.</h2><p class="section-copy"> Birinchi versiyada murakkab to&#39;lov tizimi yoki katta admin panel shart emas. Muhimi, buyurtmani tez qabul qilish va dostavkani boshqarish. </p></div><div class="grid gap-4"><!--[-->`);
      ssrRenderList(steps, (step) => {
        _push(`<article class="panel p-5 sm:p-6"><p class="text-lg font-bold">${ssrInterpolate(step.title)}</p><p class="mt-2 text-sm leading-7 text-[var(--muted)]">${ssrInterpolate(step.text)}</p></article>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ProcessSection.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const __nuxt_component_3 = Object.assign(_sfc_main$6, { __name: "ProcessSection" });
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "CatalogPreview",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "mahsulotlar",
        class: "shell py-10 sm:py-14"
      }, _attrs))}><div class="panel p-7 sm:p-10"><div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"><div class="max-w-2xl"><p class="pill bg-white/80 text-[var(--brand-dark)]">Mahsulot bloklari</p><h2 class="section-title mt-5">Do&#39;kondagi eng kerakli kategoriyalarni oldinga olib chiqish kerak.</h2></div><p class="max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base"> Bu yerda to&#39;liq marketplace emas, balki mijoz eng ko&#39;p qidiradigan mahsulotlarni tez topadigan soddalashtirilgan katalog ko&#39;rsatiladi. </p></div><div class="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4"><!--[-->`);
      ssrRenderList(unref(productCategories), (category) => {
        _push(`<article class="catalog-card-lock rounded-[24px] border border-[var(--line)] bg-[var(--surface-strong)] p-5"><div class="catalog-card-lock__content"><p class="text-lg font-bold">${ssrInterpolate(category.name)}</p><p class="mt-3 text-sm leading-7 text-[var(--muted)]">${ssrInterpolate(category.items.map((item) => item.name).join(", "))}</p></div><div class="catalog-card-lock__overlay"><p class="catalog-card-lock__title">Mahsulotlar yopiq</p><p class="catalog-card-lock__detail">Productionda mock katalog blur holatda turadi.</p></div></article>`);
      });
      _push(`<!--]--></div><div class="mt-8">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "inline-flex rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--brand-dark)]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Barcha mahsulotlarni ko‘rish `);
          } else {
            return [
              createTextVNode(" Barcha mahsulotlarni ko‘rish ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/CatalogPreview.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const __nuxt_component_4 = Object.assign(_sfc_main$5, { __name: "CatalogPreview" });
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "DeliveryInfoSection",
  __ssrInlineRender: true,
  setup(__props) {
    const schedule = [
      { day: "Dushanba - Juma", hours: "08:00 - 21:00", note: "Asosiy buyurtma oqimi" },
      { day: "Shanba", hours: "09:00 - 20:00", note: "Kechki payt ham qabul qilinadi" },
      { day: "Yakshanba", hours: "10:00 - 18:00", note: "Faqat tezkor mahsulotlar" }
    ];
    const coverage = [
      "Markaziy ko'cha va unga yaqin mahallalar",
      "Maktab, poliklinika va bozor atrofi",
      "Oldindan yozilgan chekka manzillar"
    ];
    const faqs = [
      {
        question: "Minimal buyurtma bormi?",
        answer: "Yo'q. Lekin uzoq manzil bo'lsa operator yetkazish shartini oldindan aytadi."
      },
      {
        question: "To'lov qanday qilinadi?",
        answer: "Ko'p hollarda yetkazib berilganda qilinadi. Zarur bo'lsa oldindan o'tkazma ham kelishiladi."
      },
      {
        question: "Saytda yo'q mahsulotni ham so'rasa bo'ladimi?",
        answer: `Ha. ${telegramGroupHandle} guruhiga yozib mavjudligini tekshirtirish mumkin.`
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "hudud-va-vaqt",
        class: "shell py-10 sm:py-14"
      }, _attrs))}><div class="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]"><div class="panel p-7 sm:p-10"><p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Dostavka ma&#39;lumoti</p><h2 class="section-title mt-5">Qachon ishlaymiz va qaysi hududlarga boramiz.</h2><p class="section-copy"> Telegramga o&#39;tishdan oldin foydalanuvchi eng muhim savollarga shu yerning o&#39;zida javob oladi: ish vaqti, qamrov hududi va buyurtma usuli. </p><div class="mt-8 space-y-3"><!--[-->`);
      ssrRenderList(schedule, (item) => {
        _push(`<article class="rounded-[24px] border border-[var(--line)] bg-white/70 p-4"><div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"><div><p class="text-lg font-bold">${ssrInterpolate(item.day)}</p><p class="mt-1 text-sm text-[var(--muted)]">${ssrInterpolate(item.note)}</p></div><p class="text-base font-black text-[var(--brand)]">${ssrInterpolate(item.hours)}</p></div></article>`);
      });
      _push(`<!--]--></div><div class="mt-8 flex flex-col gap-3 sm:flex-row"><a${ssrRenderAttr("href", unref(telegramGroupUrl))} target="_blank" rel="noopener noreferrer" class="rounded-full bg-[var(--brand)] px-6 py-3 text-center text-sm font-bold text-white">${ssrInterpolate(unref(telegramGroupHandle))} ga yozish </a><a${ssrRenderAttr("href", `tel:${unref(phoneNumber)}`)} class="rounded-full border border-[var(--line)] bg-white px-6 py-3 text-center text-sm font-bold text-[var(--text)]">${ssrInterpolate(unref(phoneDisplay))}</a></div></div><div class="grid gap-6"><div class="panel p-7 sm:p-10"><p class="text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-dark)]">Qamrov hududi</p><div class="mt-5 grid gap-3"><!--[-->`);
      ssrRenderList(coverage, (zone) => {
        _push(`<div class="rounded-[22px] border border-[var(--line)] bg-[var(--surface-strong)] p-4 text-sm leading-7 text-[var(--text)]">${ssrInterpolate(zone)}</div>`);
      });
      _push(`<!--]--></div></div><div class="panel p-7 sm:p-10"><p class="text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-dark)]">Ko&#39;p so&#39;raladigan savollar</p><div class="mt-5 grid gap-3"><!--[-->`);
      ssrRenderList(faqs, (faq) => {
        _push(`<article class="rounded-[22px] border border-[var(--line)] bg-white/70 p-4"><p class="text-lg font-bold">${ssrInterpolate(faq.question)}</p><p class="mt-2 text-sm leading-7 text-[var(--muted)]">${ssrInterpolate(faq.answer)}</p></article>`);
      });
      _push(`<!--]--></div></div></div></div></section>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/DeliveryInfoSection.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const __nuxt_component_5 = Object.assign(_sfc_main$4, { __name: "DeliveryInfoSection" });
const mapEmbedUrl = "https://maps.google.com/maps?q=38.869666,65.62472&z=18&output=embed";
const directionsUrl = "https://www.google.com/maps/place/Lagandi+Xususiy+Firmasi/@38.8696973,65.6248138,17.54z/data=!4m6!3m5!1s0x3f4ebb596b790e11:0xf5ddd4a858078065!8m2!3d38.869666!4d65.62472!16s%2Fg%2F11sr2q4p0k?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MDMwOS4wIKXMDSoASAFQAw%3D%3D";
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "MapSection",
  __ssrInlineRender: true,
  setup(__props) {
    const locationFacts = [
      { label: "Viloyat", value: "Qashqadaryo" },
      { label: "Shahar", value: "Qarshi" },
      { label: "Do'kon", value: "Lagandi Xususiy Firmasi" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "manzil",
        class: "shell py-10 sm:py-14"
      }, _attrs))}><div class="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]"><div class="panel p-7 sm:p-10"><p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Do&#39;kon manzili</p><h2 class="section-title mt-5">Lagandi Shop xaritada ham aniq ko&#39;rinadi.</h2><p class="section-copy"> Buyurtma Telegram orqali olinadi, lekin manzil ham bosh sahifada ochiq ko&#39;rinishi kerak. Asosiy nuqta: Qashqadaryo viloyati, Qarshi hududidagi Lagandi Xususiy Firmasi. </p><div class="mt-8 grid gap-3"><!--[-->`);
      ssrRenderList(locationFacts, (fact) => {
        _push(`<article class="rounded-[22px] border border-[var(--line)] bg-white/70 p-4"><p class="text-sm uppercase tracking-[0.16em] text-[var(--muted)]">${ssrInterpolate(fact.label)}</p><p class="mt-2 text-lg font-black text-[var(--text)]">${ssrInterpolate(fact.value)}</p></article>`);
      });
      _push(`<!--]--></div><div class="mt-8 rounded-[24px] border border-[var(--line)] bg-[var(--surface-strong)] p-5"><p class="text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-dark)]">Mo&#39;ljal</p><p class="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-base"> Xarita bloki foydalanuvchiga do&#39;konning qayerda ekanini tez ko&#39;rsatadi. Yetkazib berish yoki olib ketish bo&#39;yicha gaplashganda shu nuqta asosiy orientir bo&#39;ladi. </p></div><a${ssrRenderAttr("href", directionsUrl)} target="_blank" rel="noopener noreferrer" class="mt-8 inline-flex rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white"> Google Maps&#39;da ochish </a></div><div class="panel overflow-hidden p-3 sm:p-4"><iframe title="Lagandi Shop manzili xaritada"${ssrRenderAttr("src", mapEmbedUrl)} loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="h-[320px] w-full rounded-[24px] border-0 sm:h-[420px]"></iframe></div></div></section>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/MapSection.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_6 = Object.assign(_sfc_main$3, { __name: "MapSection" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "NewsPreviewSection",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "shell py-10 sm:py-14" }, _attrs))}><div class="panel p-6 sm:p-10"><div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"><div class="max-w-3xl"><p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Yangiliklar</p><h2 class="section-title mt-5">Dostavkamizga yangi savdo nuqtalari qo&#39;shilmoqda.</h2><p class="section-copy"> Sayt faqat katalog emas. Yangi hamkorlar, yangi mahsulotlar va kengaygan assortiment ham shu yerda ko&#39;rsatiladi. </p></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/news",
        class: "inline-flex rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--brand-dark)]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Barcha yangiliklarni ko&#39;rish `);
          } else {
            return [
              createTextVNode(" Barcha yangiliklarni ko'rish ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="mt-8 grid gap-4 md:grid-cols-2"><!--[-->`);
      ssrRenderList(unref(newsItems), (item) => {
        _push(`<article class="rounded-[24px] border border-[var(--line)] bg-white/75 p-5"><div class="flex items-center justify-between gap-3"><span class="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">${ssrInterpolate(item.badge)}</span><span class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">${ssrInterpolate(item.dateLabel)}</span></div><h3 class="mt-4 text-xl font-bold">${ssrInterpolate(item.title)}</h3><p class="mt-3 text-sm leading-7 text-[var(--muted)]">${ssrInterpolate(item.summary)}</p></article>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/NewsPreviewSection.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_7 = Object.assign(_sfc_main$2, { __name: "NewsPreviewSection" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ContactSection",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_TelegramOpenButton = __nuxt_component_0$1;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "boglanish",
        class: "shell py-10 pb-16 sm:py-14 sm:pb-20"
      }, _attrs))}><div class="grid gap-6 lg:grid-cols-[1fr_0.9fr]"><div class="panel p-7 sm:p-10"><p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Telegramga o&#39;tish</p><h2 class="section-title mt-5">Asosiy buyurtma oqimi Telegram guruh orqali ishlaydi.</h2><p class="section-copy"> Sayt odamni qiziqtiradi, Telegram guruh esa uni mijozga aylantiradi. Guruhda yangi mahsulot, narx yangilanishi va tez buyurtma yozish imkoniyati bo&#39;ladi. </p><div class="mt-8 flex flex-col gap-3 sm:flex-row">`);
      _push(ssrRenderComponent(_component_TelegramOpenButton, {
        label: `${unref(telegramGroupHandle)} ga kirish`,
        class: "rounded-full bg-[var(--brand)] px-6 py-3 text-center text-sm font-bold text-white"
      }, null, _parent));
      _push(`<a${ssrRenderAttr("href", `tel:${unref(phoneNumber)}`)} class="rounded-full bg-[var(--text)] px-6 py-3 text-center text-sm font-bold text-white">${ssrInterpolate(unref(phoneDisplay))}</a></div></div><div class="panel p-7 sm:p-10"><div class="space-y-5"><div class="rounded-[22px] border border-[var(--line)] bg-[var(--surface-strong)] p-4"><p class="text-sm uppercase tracking-[0.18em] text-[var(--muted)]">Tez kirish</p><p class="mt-2 text-lg font-bold">${ssrInterpolate(unref(telegramGroupHandle))}</p><p class="mt-2 text-sm leading-7 text-[var(--muted)]"> Telegram ilova bor bo&#39;lsa to&#39;g&#39;ridan-to&#39;g&#39;ri ochiladi, bo&#39;lmasa web versiya ochiladi. </p></div><div><p class="text-sm uppercase tracking-[0.18em] text-[var(--muted)]">Telegram foydasi</p><p class="mt-2 text-lg font-bold">Mijozlar guruhga kirib doimiy kuzatib boradi</p></div><div><p class="text-sm uppercase tracking-[0.18em] text-[var(--muted)]">Kontent rejasi</p><p class="mt-2 text-lg font-bold">Yangi mahsulot, aksiya va narxlarni guruhda chiqarish</p></div><div><p class="text-sm uppercase tracking-[0.18em] text-[var(--muted)]">Qo&#39;shimcha aloqa</p><p class="mt-2 text-lg font-bold">${ssrInterpolate(unref(phoneDisplay))}</p></div></div></div></div></section>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ContactSection.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_8 = Object.assign(_sfc_main$1, { __name: "ContactSection" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const config = useRuntimeConfig();
    const siteUrl = config.public.siteUrl;
    useSeoMeta({
      title: "Lagandi Shop | Telegram guruh orqali buyurtma",
      description: "Lagandi Shop mahsulotlarini ko'ring, @ochiq_savdo_uz Telegram guruhiga kiring va Qarshi, Lagandi bo'yicha buyurtmani tez yuboring.",
      ogTitle: "Lagandi Shop | Telegram guruh orqali buyurtma",
      ogDescription: "Lagandi Shop mahsulotlarini ko'ring, @ochiq_savdo_uz Telegram guruhiga kiring va Qarshi, Lagandi bo'yicha buyurtmani tez yuboring.",
      ogUrl: siteUrl,
      ogImage: `${siteUrl}/og-cover.svg`,
      twitterTitle: "Lagandi Shop | Telegram guruh orqali buyurtma",
      twitterDescription: "Lagandi Shop mahsulotlarini ko'ring, @ochiq_savdo_uz Telegram guruhiga kiring va Qarshi, Lagandi bo'yicha buyurtmani tez yuboring.",
      twitterImage: `${siteUrl}/og-cover.svg`
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppHeader = __nuxt_component_0;
      const _component_HeroSection = __nuxt_component_1;
      const _component_FeaturesSection = __nuxt_component_2;
      const _component_ProcessSection = __nuxt_component_3;
      const _component_CatalogPreview = __nuxt_component_4;
      const _component_DeliveryInfoSection = __nuxt_component_5;
      const _component_MapSection = __nuxt_component_6;
      const _component_NewsPreviewSection = __nuxt_component_7;
      const _component_ContactSection = __nuxt_component_8;
      const _component_MobileActionBar = __nuxt_component_1$1;
      _push(`<main${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_AppHeader, null, null, _parent));
      _push(ssrRenderComponent(_component_HeroSection, null, null, _parent));
      _push(ssrRenderComponent(_component_FeaturesSection, null, null, _parent));
      _push(ssrRenderComponent(_component_ProcessSection, null, null, _parent));
      _push(ssrRenderComponent(_component_CatalogPreview, null, null, _parent));
      _push(ssrRenderComponent(_component_DeliveryInfoSection, null, null, _parent));
      _push(ssrRenderComponent(_component_MapSection, null, null, _parent));
      _push(ssrRenderComponent(_component_NewsPreviewSection, null, null, _parent));
      _push(ssrRenderComponent(_component_ContactSection, null, null, _parent));
      _push(ssrRenderComponent(_component_MobileActionBar, null, null, _parent));
      _push(`</main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };;globalThis.__timing__.logEnd('Load chunks/build/index-Dv_eJSCT');
//# sourceMappingURL=index-Dv_eJSCT.mjs.map
