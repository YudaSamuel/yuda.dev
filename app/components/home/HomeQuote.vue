<script setup lang="ts">
const { yuda } = useAppConfig()
const wa = computed(() => {
  const d = yuda.business.whatsapp.replace(/\D/g, '')
  return d ? `https://wa.me/${d}` : ''
})
</script>

<template>
  <section id="teklif" class="border-t border-border py-24 text-center sm:py-32" aria-labelledby="teklif-baslik">
    <UiContainer>
      <h2 id="teklif-baslik" class="text-4xl font-semibold leading-tight sm:text-6xl">Projenizi konuşalım</h2>
      <p class="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
        Ücretsiz keşif görüşmesinde ihtiyacınızı dinler, size yazılı ve net bir teklif hazırlarız.
      </p>
      <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <UiButton to="/iletisim" size="lg">Ücretsiz teklif al</UiButton>
        <UiButton v-if="wa" :to="wa" size="lg" variant="secondary">
          <Icon name="lucide:message-circle" class="size-4" aria-hidden="true" />WhatsApp'tan yaz
        </UiButton>
        <a :href="`mailto:${yuda.business.email}`" class="inline-flex min-h-11 items-center justify-center rounded-lg border border-border bg-card px-5 text-[0.9375rem] font-medium shadow-xs transition-colors duration-150 hover:bg-bg-inset">{{ yuda.business.email }}</a>
      </div>
      <p class="mt-8 text-sm text-fg-muted">Hizmet bölgesi: {{ yuda.business.areaServed.join(', ') }}</p>
    </UiContainer>
  </section>
</template>
