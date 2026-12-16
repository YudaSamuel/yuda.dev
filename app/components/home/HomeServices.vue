<script setup lang="ts">
const { data: services } = await useAsyncData('home-services', () =>
  queryCollection('services').select('path', 'navTitle', 'summary', 'icon', 'order').order('order', 'ASC').all())
const slug = (p: string) => p.split('/').filter(Boolean).pop()
const rows = [
  ['Emlak ofisi', 'Arandı'],
  ['Butik otel', 'Teklif'],
  ['Diş kliniği', 'Kazanıldı'],
]
</script>

<template>
  <section id="hizmetler" class="border-t border-border py-20 sm:py-28" aria-labelledby="hizmetler-baslik">
    <UiContainer>
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <HomeSectionHead id="hizmetler-baslik" title="Tasarımdan güvenlik testine tek ekip" subtitle="İhtiyacınız olan parçayı seçin ya da projeyi baştan sona bize bırakın." />
        <UiButton to="/hizmetler" variant="secondary" class="self-start lg:self-auto">Tüm hizmetler</UiButton>
      </div>

      <ul class="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <li v-for="(s, i) in services" :key="s.path" :class="i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'">
          <NuxtLink :to="s.path" class="card-lift group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
            <!-- Decorative sample of the service -->
            <div class="relative hidden h-48 overflow-hidden border-b sm:block border-border bg-bg-subtle px-6 pt-6 text-xs" aria-hidden="true">
              <div v-if="slug(s.path) === 'web-tasarim'" class="mx-auto h-full max-w-sm rounded-t-lg border border-b-0 border-border bg-card p-4 shadow-xs">
                <p class="flex items-center gap-2 rounded-full border border-border px-3 py-2"><Icon name="lucide:search" class="size-3.5 text-fg-muted" />denize sıfır butik otel</p>
                <div class="mt-4"><p class="text-fg-muted">ornek-otel.com</p><p class="mt-0.5 text-sm font-medium text-brand">Kaleiçi'nde 12 odalı butik otel</p><p class="mt-1 text-fg-muted">Odalar, fiyatlar ve online rezervasyon.</p></div>
                <div class="mt-4 space-y-2"><p class="h-2 w-2/3 rounded-full bg-placeholder" /><p class="h-2 w-full rounded-full bg-bg-inset" /></div>
              </div>
              <div v-else-if="slug(s.path) === 'yazilim-gelistirme'" class="mx-auto h-full max-w-sm rounded-t-lg border border-b-0 border-border bg-card shadow-xs">
                <p class="flex justify-between border-b border-border px-4 py-2.5 text-fg-muted"><span>Müşteri</span><span>Durum</span></p>
                <p v-for="r in rows" :key="r[0]" class="flex items-center justify-between border-b border-border px-4 py-2.5"><span class="font-medium">{{ r[0] }}</span><span class="rounded-md border border-border px-2 py-0.5" :class="r[1] === 'Kazanıldı' ? 'border-primary bg-primary text-primary-fg' : 'text-fg-muted'">{{ r[1] }}</span></p>
              </div>
              <div v-else-if="slug(s.path) === 'mobil-uygulama'" class="mx-auto h-full w-40 rounded-t-[1.75rem] border-[5px] border-b-0 border-fg bg-card px-3 pt-3">
                <p class="mx-auto h-1.5 w-10 rounded-full bg-fg" />
                <p class="mt-4 text-sm font-medium">Turlarım</p>
                <p class="mt-2 rounded-md border border-border p-2"><span class="block font-medium">Kekova tekne turu</span><span class="text-fg-muted">Yarın, 09.00</span></p>
                <p class="mt-2 rounded-md bg-primary py-1.5 text-center text-primary-fg">Bileti göster</p>
              </div>
              <div v-else-if="slug(s.path) === 'e-ticaret'" class="mx-auto h-full max-w-64 rounded-t-lg border border-b-0 border-border bg-card p-4 shadow-xs">
                <p class="text-sm font-medium">Sepetiniz</p>
                <p class="mt-3 flex justify-between"><span>Portakal reçeli, 2 adet</span><span class="tabular-nums">₺360</span></p>
                <p class="mt-2 flex justify-between text-fg-muted"><span>Kargo</span><span class="tabular-nums">₺75</span></p>
                <p class="mt-3 flex justify-between border-t border-border pt-3 font-medium"><span>Toplam</span><span class="tabular-nums">₺435</span></p>
                <p class="mt-3 rounded-md bg-primary py-2 text-center text-primary-fg">Ödemeye geç</p>
              </div>
              <div v-else class="mx-auto h-full max-w-72 rounded-t-lg border border-b-0 border-zinc-800 bg-zinc-950 p-4 font-mono leading-relaxed text-zinc-400">
                <p>Yorum alanına yazılan:</p>
                <p class="mt-1 text-[#ff7878]">&lt;script&gt;cookie çal&lt;/script&gt;</p>
                <p class="mt-4">Sayfada görünen:</p>
                <p class="mt-1 text-zinc-100">Düz metin. Kod çalışmadı.</p>
              </div>
            </div>
            <div class="flex flex-1 flex-col p-6">
              <h3 class="flex items-center justify-between text-lg font-semibold">{{ s.navTitle }}<Icon name="lucide:arrow-right" class="size-4 text-fg-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-fg" aria-hidden="true" /></h3>
              <p class="mt-1.5 leading-relaxed text-fg-muted">{{ s.summary }}</p>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </UiContainer>
  </section>
</template>
