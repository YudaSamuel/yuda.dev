<script setup lang="ts">
import { sectors } from '~/data/home'
</script>

<template>
  <section id="cozumler" class="border-t border-border bg-bg-subtle py-20 sm:py-28" aria-labelledby="cozumler-baslik">
    <UiContainer>
      <HomeSectionHead id="cozumler-baslik" title="Sektörünüze göre çözümler" subtitle="En sık duyduğumuz sorunlar ve onlar için kurduğumuz sistemler." />
      <ul class="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="s in sectors" :key="s.title" class="bg-card">
          <NuxtLink :to="s.to" class="block h-full p-5 transition-colors duration-200 hover:bg-bg-inset focus-visible:-outline-offset-2 sm:p-7">
            <Icon :name="s.icon" class="size-5" aria-hidden="true" />
            <h3 class="mt-3 font-semibold sm:mt-4">{{ s.title }}</h3>
            <p class="mt-2 hidden text-[0.9375rem] leading-relaxed text-fg-muted sm:block">{{ s.problem }}</p>
            <p class="mt-2 text-[0.9375rem] leading-relaxed">{{ s.solution }}</p>
          </NuxtLink>
        </li>
      </ul>
    </UiContainer>
  </section>
</template>
