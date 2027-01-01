<script setup lang="ts">
const { open, init, choose } = useCookieChoice()
onMounted(init)
// Both answers look the same on purpose: refusing must be as easy as accepting.
const button = 'inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-fg shadow-xs transition-colors hover:bg-bg-inset'
</script>

<template>
  <section
    v-if="open"
    id="cerez-bildirimi"
    tabindex="-1"
    aria-label="Çerez tercihi"
    class="fixed inset-x-4 bottom-4 z-50 rounded-xl border border-border bg-card p-5 shadow-lg sm:right-auto sm:max-w-sm"
  >
    <p class="text-sm leading-relaxed text-fg-muted">
      Siteyi kaç kişinin ziyaret ettiğini görmek için Google Analytics çerezi kullanmak istiyoruz. Reddederseniz site aynı şekilde çalışır.
      <NuxtLink to="/gizlilik" class="font-medium text-fg underline underline-offset-4">Ayrıntılar</NuxtLink>
    </p>
    <div class="mt-4 flex gap-3">
      <button type="button" :class="button" @click="choose('red')">Reddet</button>
      <button type="button" :class="button" @click="choose('kabul')">Kabul et</button>
    </div>
  </section>
</template>
