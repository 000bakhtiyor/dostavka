<script setup lang="ts">
defineOptions({
  inheritAttrs: false
})

const props = withDefaults(defineProps<{
  label?: string
}>(), {
  label: 'Telegramda ochish'
})

import { telegramGroupAppUrl, telegramGroupUrl } from '~/data/contact'

function openTelegram() {
  if (!import.meta.client) {
    return
  }

  const isMobile = /Android|iPhone|iPad|iPod/i.test(window.navigator.userAgent)

  if (!isMobile) {
    window.open(telegramGroupUrl, '_blank', 'noopener,noreferrer')
    return
  }

  const fallbackTimer = window.setTimeout(() => {
    window.location.href = telegramGroupUrl
  }, 700)

  window.addEventListener(
    'blur',
    () => {
      window.clearTimeout(fallbackTimer)
    },
    { once: true }
  )

  window.location.href = telegramGroupAppUrl
}
</script>

<template>
  <button
    type="button"
    v-bind="$attrs"
    @click="openTelegram"
  >
    {{ label }}
  </button>
</template>
