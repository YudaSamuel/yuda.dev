<script setup lang="ts">
const props = defineProps<{ page: number; totalPages: number; base?: string }>()
const href = (n: number) => (n === 1 ? (props.base ?? '/blog') : `${props.base ?? '/blog'}/sayfa/${n}`)
const step = 'inline-flex h-11 items-center gap-1.5 rounded-lg border border-border bg-card px-4 text-sm font-medium shadow-xs transition-colors duration-150 hover:bg-bg-inset sm:h-9 sm:border-transparent sm:px-3 sm:shadow-none'
</script>

<!-- Phones: previous / "2 / 5" / next across the full width. From sm up: numbers with gaps. -->
<template>
  <nav v-if="totalPages > 1" aria-label="Sayfalar" class="mb-16 mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-t border-border pt-6 sm:mb-20 sm:flex sm:justify-center sm:gap-1">
    <NuxtLink v-if="page > 1" :to="href(page - 1)" :class="step" class="justify-self-start" rel="prev">
      <Icon name="lucide:chevron-left" class="size-4" aria-hidden="true" />Önceki
    </NuxtLink>
    <span v-else class="sm:hidden" />

    <p class="text-sm tabular-nums whitespace-nowrap text-fg-muted sm:hidden"><span class="sr-only">Sayfa </span>{{ page }} / {{ totalPages }}</p>
    <ul class="hidden items-center gap-1 sm:flex">
      <li v-for="(n, i) in pageWindow(page, totalPages)" :key="n ?? `gap-${i}`">
        <span v-if="n === null" class="inline-flex size-9 items-center justify-center text-fg-muted" aria-hidden="true">…</span>
        <NuxtLink
          v-else :to="href(n)" :aria-label="`Sayfa ${n}`" :aria-current="n === page ? 'page' : undefined"
          class="inline-flex size-9 items-center justify-center rounded-lg border text-sm font-medium tabular-nums transition-colors duration-150"
          :class="n === page ? 'border-border bg-card shadow-xs' : 'border-transparent text-fg-muted hover:bg-bg-inset hover:text-fg'"
        >{{ n }}</NuxtLink>
      </li>
    </ul>

    <NuxtLink v-if="page < totalPages" :to="href(page + 1)" :class="step" class="justify-self-end" rel="next">
      Sonraki<Icon name="lucide:chevron-right" class="size-4" aria-hidden="true" />
    </NuxtLink>
    <span v-else class="sm:hidden" />
  </nav>
</template>
