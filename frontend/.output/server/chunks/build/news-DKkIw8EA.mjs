globalThis.__timing__.logStart('Load chunks/build/news-DKkIw8EA');import { _ as __nuxt_component_0, t as telegramGroupUrl, a as telegramGroupHandle, b as __nuxt_component_1 } from './MobileActionBar-DNXekVCh.mjs';
import { defineComponent, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { n as newsItems } from './news-DhdSkZhd.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "news",
  __ssrInlineRender: true,
  setup(__props) {
    const config = useRuntimeConfig();
    const siteUrl = config.public.siteUrl;
    useSeoMeta({
      title: "Yangiliklar | Lagandi Shop",
      description: "Dostavka xizmatimizga qo'shilgan yangi savdo nuqtalari va assortiment yangiliklarini ko'ring.",
      ogTitle: "Yangiliklar | Lagandi Shop",
      ogDescription: "Dostavka xizmatimizga qo'shilgan yangi savdo nuqtalari va assortiment yangiliklarini ko'ring.",
      ogUrl: `${siteUrl}/news`,
      ogImage: `${siteUrl}/og-cover.svg`,
      twitterTitle: "Yangiliklar | Lagandi Shop",
      twitterDescription: "Dostavka xizmatimizga qo'shilgan yangi savdo nuqtalari va assortiment yangiliklarini ko'ring.",
      twitterImage: `${siteUrl}/og-cover.svg`
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppHeader = __nuxt_component_0;
      const _component_MobileActionBar = __nuxt_component_1;
      _push(`<main${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_AppHeader, null, null, _parent));
      _push(`<section class="shell pb-8 pt-8 sm:pb-10 sm:pt-10"><div class="panel p-5 sm:p-10"><div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"><div class="max-w-3xl"><p class="pill bg-[var(--accent-soft)] text-[var(--accent)]">Yangiliklar sahifasi</p><h1 class="mt-5 text-3xl font-black leading-tight sm:text-5xl"> Dostavkamizga <span class="text-[var(--brand)]">yangi hamkorlar</span> qo&#39;shilmoqda </h1><p class="mt-4 max-w-2xl text-[15px] leading-7 text-[var(--muted)] sm:mt-5 sm:text-lg"> Mijozlar yangi mahsulot yoki yangi savdo nuqtasi qo&#39;shilganini shu bo&#39;limda ko&#39;radi va keyin Telegram guruhga o&#39;tib buyurtma beradi. </p></div><a${ssrRenderAttr("href", unref(telegramGroupUrl))} target="_blank" rel="noopener noreferrer" class="inline-flex rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white">${ssrInterpolate(unref(telegramGroupHandle))} ga kirish </a></div></div></section><section class="shell pb-16 sm:pb-20"><div class="grid gap-6"><!--[-->`);
      ssrRenderList(unref(newsItems), (item) => {
        _push(`<article class="panel p-6 sm:p-8"><div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div class="flex items-center gap-3"><span class="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">${ssrInterpolate(item.badge)}</span><span class="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">${ssrInterpolate(item.dateLabel)}</span></div><a${ssrRenderAttr("href", unref(telegramGroupUrl))} target="_blank" rel="noopener noreferrer" class="text-sm font-bold text-[var(--brand-dark)]"> Telegramda buyurtma berish </a></div><h2 class="mt-5 text-2xl font-bold sm:text-3xl">${ssrInterpolate(item.title)}</h2><p class="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">${ssrInterpolate(item.summary)}</p></article>`);
      });
      _push(`<!--]--></div></section>`);
      _push(ssrRenderComponent(_component_MobileActionBar, null, null, _parent));
      _push(`</main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/news.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };;globalThis.__timing__.logEnd('Load chunks/build/news-DKkIw8EA');
//# sourceMappingURL=news-DKkIw8EA.mjs.map
