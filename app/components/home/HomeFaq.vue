<script setup lang="ts">
import { homeFaqs } from '~/data/home'
</script>

<template>
  <section id="sss" class="border-t border-border bg-bg-subtle py-20 sm:py-28" aria-labelledby="sss-baslik">
    <UiContainer>
      <div class="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <HomeSectionHead id="sss-baslik" title="Sıkça sorulan sorular" subtitle="Aradığınız cevap burada yoksa bize yazın; genellikle aynı gün dönüyoruz." />
          <UiButton to="/iletisim" variant="secondary" class="mt-8">Soru sor</UiButton>
        </div>
        <div class="divide-y divide-border rounded-xl border border-border bg-card">
          <details v-for="f in homeFaqs" :key="f.q" class="group px-6 py-1">
            <summary class="flex list-none items-center justify-between gap-6 py-5 text-left font-medium text-fg [&::-webkit-details-marker]:hidden">
              <h3 class="text-base font-semibold">{{ f.q }}</h3>
              <span class="inline-flex shrink-0 text-fg-muted transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                <Icon name="lucide:plus" class="size-4" />
              </span>
            </summary>
            <p class="pb-6 pr-12 leading-relaxed text-fg-muted">{{ f.a }}</p>
          </details>
        </div>
      </div>
    </UiContainer>
  </section>
</template>
