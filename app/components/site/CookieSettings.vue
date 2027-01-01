<script setup lang="ts">
const { open, choose } = useCookieChoice()
const button = 'inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-fg shadow-xs transition-colors hover:bg-bg-inset'
</script>

<template>
  <section
    v-if="open"
    id="cerez-tercihleri"
    tabindex="-1"
    aria-label="Çerez tercihleri"
    class="fixed inset-x-4 bottom-4 z-50 rounded-xl border border-border bg-card p-5 shadow-lg sm:right-auto sm:max-w-sm"
  >
    <p class="text-sm leading-relaxed text-fg-muted">
      Site ziyaretlerini Google Analytics çerezleriyle ölçüyoruz. İstemezseniz bu tarayıcı için kapatabilirsiniz.
      <NuxtLink to="/gizlilik" class="font-medium text-fg underline underline-offset-4">Ayrıntılar</NuxtLink>
    </p>
    <div class="mt-4 flex gap-3">
      <button type="button" :class="button" @click="choose(false)">Ölçümü kapat</button>
      <button type="button" :class="button" @click="choose(true)">Açık kalsın</button>
    </div>
  </section>
</template>
