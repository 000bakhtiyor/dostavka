<template>
  <div class="mobile-action-bar md:hidden">
    <div class="mobile-action-inner">
      <TelegramOpenButton
        label="Telegramga kirish"
        class="flex-1 rounded-full bg-[var(--brand)] px-4 py-3 text-center text-sm font-bold text-white"
      >
      </TelegramOpenButton>
      <NuxtLink
        to="/news"
        class="flex-1 rounded-full bg-[var(--text)] px-4 py-3 text-center text-sm font-bold text-white"
      >
        Yangiliklar
      </NuxtLink>
    </div>
  </div>
</template>
