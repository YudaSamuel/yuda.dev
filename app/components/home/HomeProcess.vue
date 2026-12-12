<script setup lang="ts">
import { processSteps } from '~/data/home'
</script>

<template>
  <section id="surec" class="py-20 sm:py-28" aria-labelledby="surec-baslik">
    <UiContainer>
      <HomeSectionHead id="surec-baslik" title="Her adımda elinizde somut bir çıktı olur" subtitle="Ne zaman ne göreceğinizi baştan bilirsiniz." />
      <ol class="mt-12 grid gap-8 lg:grid-cols-5 lg:gap-6">
        <li v-for="(step, i) in processSteps" :key="step.key" data-step class="relative flex flex-col border-l border-border pl-6 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-6">
          <span class="absolute -left-[5px] top-2 size-[9px] rounded-full lg:-top-[5px] lg:left-0" :class="i === processSteps.length - 1 ? 'bg-brand-bright' : 'bg-fg'" aria-hidden="true" />
          <h3 class="font-semibold">{{ i + 1 }}. {{ step.title }}</h3>
          <p class="mt-2 text-[0.9375rem] leading-relaxed text-fg-muted">{{ step.text }}</p>
          <p class="mt-auto pt-4 text-sm font-medium">{{ step.out }}</p>
        </li>
      </ol>
    </UiContainer>
  </section>
</template>
