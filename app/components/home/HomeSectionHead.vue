<script setup lang="ts">
defineProps<{ id: string; title: string; subtitle?: string }>()
</script>

<template>
  <div class="max-w-2xl">
    <h2 :id="id" class="text-3xl font-semibold leading-tight sm:text-[2.5rem]">{{ title }}</h2>
    <p v-if="subtitle" class="mt-3 text-lg leading-relaxed text-fg-muted">{{ subtitle }}</p>
  </div>
</template>
