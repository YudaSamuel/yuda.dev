<script setup lang="ts">
const props = withDefaults(defineProps<{
  to: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
}>(), { variant: 'primary', size: 'md' })

const external = computed(() => /^https?:\/\//.test(props.to))
const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150',
  props.size === 'lg' ? 'min-h-11 px-5 text-[0.9375rem]' : 'min-h-9 px-3.5 text-sm',
  props.variant === 'primary' && 'bg-primary text-primary-fg hover:bg-primary-hover',
  props.variant === 'secondary' && 'border border-border bg-card text-fg shadow-xs hover:bg-bg-inset',
  props.variant === 'ghost' && 'text-fg hover:bg-bg-inset',
])
</script>

<template>
  <a v-if="external" :href="to" target="_blank" rel="noopener" :class="classes"><slot /></a>
  <NuxtLink v-else :to="to" :class="classes"><slot /></NuxtLink>
</template>
