globalThis.__timing__.logStart('Load chunks/build/MobileActionBar-DNXekVCh');import { _ as __nuxt_component_0$2 } from './nuxt-link-CG5DvWjI.mjs';
import { defineComponent, computed, mergeProps, withCtx, createVNode, unref, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { _ as _export_sfc, a as useRoute } from './server.mjs';

const phoneNumber = "+998914745099";
const phoneDisplay = "+998 91 474 50 99";
const telegramGroupUrl = "https://t.me/ochiq_savdo_uz";
const telegramGroupHandle = "@ochiq_savdo_uz";
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...{
    inheritAttrs: false
  },
  __name: "TelegramOpenButton",
  __ssrInlineRender: true,
  props: {
    label: { default: "Telegramda ochish" }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({ type: "button" }, _ctx.$attrs, _attrs))}>${ssrInterpolate(__props.label)}</button>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TelegramOpenButton.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_0$1 = Object.assign(_sfc_main$2, { __name: "TelegramOpenButton" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "AppHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const isProductsPage = computed(() => route.path === "/products");
    const isNewsPage = computed(() => route.path === "/news");
    const isHomePage = computed(() => route.path === "/");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      const _component_TelegramOpenButton = __nuxt_component_0$1;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "shell sticky top-0 z-30 pt-4 sm:pt-6" }, _attrs))}><div class="panel mobile-header px-4 py-4 sm:px-6"><div class="flex items-center justify-between gap-3"><div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "block"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="text-base font-black uppercase tracking-[0.18em] text-[var(--brand-dark)] sm:text-lg sm:tracking-[0.22em]"${_scopeId}> Lagandi Shop </p><p class="text-sm text-[var(--muted)]"${_scopeId}> Qarshi va Lagandi uchun tez buyurtma </p>`);
          } else {
            return [
              createVNode("p", { class: "text-base font-black uppercase tracking-[0.18em] text-[var(--brand-dark)] sm:text-lg sm:tracking-[0.22em]" }, " Lagandi Shop "),
              createVNode("p", { class: "text-sm text-[var(--muted)]" }, " Qarshi va Lagandi uchun tez buyurtma ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_TelegramOpenButton, {
        label: "Telegram",
        class: "inline-flex shrink-0 rounded-full bg-[var(--text)] px-4 py-3 text-center text-sm font-semibold text-white transition hover:opacity-90"
      }, null, _parent));
      _push(`</div><nav class="mt-4 grid grid-cols-3 gap-2 lg:hidden">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: ["mobile-tab", { "mobile-tab-active": unref(isHomePage) }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Bosh sahifa `);
          } else {
            return [
              createTextVNode(" Bosh sahifa ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: ["mobile-tab", { "mobile-tab-active": unref(isProductsPage) }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Mahsulotlar `);
          } else {
            return [
              createTextVNode(" Mahsulotlar ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/news",
        class: ["mobile-tab", { "mobile-tab-active": unref(isNewsPage) }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Yangiliklar `);
          } else {
            return [
              createTextVNode(" Yangiliklar ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<a href="/#imkoniyatlar" class="mobile-tab"> Afzalliklar </a><a href="/#boglanish" class="mobile-tab"> Aloqa </a><a href="/#manzil" class="mobile-tab"> Manzil </a></nav><div class="mt-4 hidden items-center justify-between gap-4 lg:flex"><nav class="flex flex-wrap items-center gap-2 text-sm font-medium text-[var(--muted)]">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: ["shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]", { "bg-white text-[var(--text)]": unref(isHomePage) }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Bosh sahifa `);
          } else {
            return [
              createTextVNode(" Bosh sahifa ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<a href="/#imkoniyatlar" class="shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]"> Imkoniyatlar </a><a href="/#manzil" class="shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]"> Manzil </a><a href="/#qanday-ishlaydi" class="shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]"> Qanday ishlaydi </a>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: ["shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]", { "bg-white text-[var(--text)]": unref(isProductsPage) }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Mahsulotlar `);
          } else {
            return [
              createTextVNode(" Mahsulotlar ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/news",
        class: ["shrink-0 rounded-full px-3 py-2 transition hover:bg-white/80 hover:text-[var(--text)]", { "bg-white text-[var(--text)]": unref(isNewsPage) }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Yangiliklar `);
          } else {
            return [
              createTextVNode(" Yangiliklar ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</nav>`);
      _push(ssrRenderComponent(_component_TelegramOpenButton, {
        label: "Telegram guruh",
        class: "rounded-full bg-[var(--text)] px-4 py-2 text-center text-sm font-semibold text-white transition hover:opacity-90"
      }, null, _parent));
      _push(`</div></div></header>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppHeader.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_0 = Object.assign(_sfc_main$1, { __name: "AppHeader" });
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_TelegramOpenButton = __nuxt_component_0$1;
  const _component_NuxtLink = __nuxt_component_0$2;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "mobile-action-bar md:hidden" }, _attrs))}><div class="mobile-action-inner">`);
  _push(ssrRenderComponent(_component_TelegramOpenButton, {
    label: "Telegramga kirish",
    class: "flex-1 rounded-full bg-[var(--brand)] px-4 py-3 text-center text-sm font-bold text-white"
  }, null, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/news",
    class: "flex-1 rounded-full bg-[var(--text)] px-4 py-3 text-center text-sm font-bold text-white"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(` Yangiliklar `);
      } else {
        return [
          createTextVNode(" Yangiliklar ")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/MobileActionBar.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]), { __name: "MobileActionBar" });

export { __nuxt_component_0 as _, telegramGroupHandle as a, __nuxt_component_1 as b, __nuxt_component_0$1 as c, phoneDisplay as d, phoneNumber as p, telegramGroupUrl as t };;globalThis.__timing__.logEnd('Load chunks/build/MobileActionBar-DNXekVCh');
//# sourceMappingURL=MobileActionBar-DNXekVCh.mjs.map
