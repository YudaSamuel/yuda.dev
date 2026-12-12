<script setup lang="ts">
const findings = [
  { target: 'Philips', title: 'Hall of Honors listesinde', text: 'Bazı alt alan adlarında bulunan güvenlik açıkları raporlandı ve kabul edildi.', cta: 'Listeyi gör', href: 'https://www.philips.com/a-w/security/coordinated-vulnerability-disclosure/hall-of-honors.html' },
  { target: 'chess.com', title: 'Stored XSS ile hesap erişimi', text: 'Kalıcı XSS zafiyeti üzerinden hesaplara erişilebildiğini gösteren bulgu raporlandı.', cta: 'Videoyu izle', href: 'https://www.youtube.com/watch?v=ikSVujJ8fp0' },
]
const promises = ['Her projede manuel güvenlik testi ve rapor', 'Kaynak kod ve erişimler sizde kalır', 'Teslimden sonra hata düzeltme garantisi']
</script>

<template>
  <section id="neden-yuda" class="bg-band py-20 text-zinc-50 sm:py-28" aria-labelledby="neden-baslik">
    <UiContainer>
      <div class="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 id="neden-baslik" class="text-3xl font-semibold leading-tight sm:text-5xl">Açığı saldırgandan önce biz buluruz</h2>
          <p class="mt-5 text-lg leading-relaxed text-zinc-400">
            Uluslararası bug bounty programlarında büyük şirketlerin sistemlerini test ediyoruz.
            Sizin için geliştirdiğimiz her sistemi de yayına almadan önce aynı gözle deneriz.
          </p>
          <ul class="mt-8 space-y-3">
            <li v-for="p in promises" :key="p" class="flex gap-3"><Icon name="lucide:check" class="mt-1 size-4 shrink-0 text-[#ff5a5a]" aria-hidden="true" />{{ p }}</li>
          </ul>
        </div>
        <ul class="divide-y divide-zinc-700/60 self-start rounded-xl border border-zinc-700/60">
          <li v-for="f in findings" :key="f.target">
            <a :href="f.href" target="_blank" rel="noopener" class="group block p-6 transition-colors duration-200 hover:bg-band-raised focus-visible:outline-zinc-50 sm:p-8">
              <p class="text-sm text-zinc-400">{{ f.target }}</p>
              <h3 class="mt-1 text-xl font-semibold">{{ f.title }}</h3>
              <p class="mt-2 leading-relaxed text-zinc-400">{{ f.text }}</p>
              <p class="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">{{ f.cta }}<Icon name="lucide:arrow-up-right" class="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></p>
            </a>
          </li>
        </ul>
      </div>
    </UiContainer>
  </section>
</template>
