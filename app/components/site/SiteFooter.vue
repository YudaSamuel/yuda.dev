<script setup lang="ts">
const { yuda } = useAppConfig()
const { reopen } = useCookieChoice()
const { data: services } = await useAsyncData('footer-services', () =>
  queryCollection('services').select('path', 'navTitle', 'order').order('order', 'ASC').all())
const year = new Date().getFullYear()
const tel = computed(() => yuda.business.phone.replace(/[^\d+]/g, ''))
</script>

<template>
  <footer class="border-t border-border bg-bg-subtle">
    <UiContainer>
      <div class="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div class="lg:col-span-2">
          <NuxtLink to="/" class="inline-flex text-fg" aria-label="Yuda ana sayfa"><SiteLogo /></NuxtLink>
          <p class="mt-4 max-w-sm leading-relaxed text-fg-muted">
            İşletmeler için web tasarım, özel yazılım, mobil uygulama ve siber güvenlik hizmetleri.
          </p>
        </div>

        <div>
          <h2 class="text-sm font-semibold text-fg">Hizmetler</h2>
          <ul class="mt-3 text-sm sm:mt-4 sm:space-y-2">
            <li v-for="s in services" :key="s.path">
              <NuxtLink :to="s.path" class="inline-flex min-h-11 items-center text-fg-muted hover:text-fg sm:min-h-0">{{ s.navTitle }}</NuxtLink>
            </li>
            <li><NuxtLink to="/urunler" class="inline-flex min-h-11 items-center text-fg-muted hover:text-fg sm:min-h-0">Hazır scriptler</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h2 class="text-sm font-semibold text-fg">İletişim</h2>
          <ul class="mt-3 text-sm sm:mt-4 sm:space-y-2">
            <li><a :href="`mailto:${yuda.business.email}`" class="inline-flex min-h-11 items-center text-fg-muted hover:text-fg sm:min-h-0">E-posta</a></li>
            <li v-if="tel"><a :href="`tel:${tel}`" class="inline-flex min-h-11 items-center text-fg-muted hover:text-fg sm:min-h-0">{{ yuda.business.phone }}</a></li>
            <li><NuxtLink to="/iletisim" class="inline-flex min-h-11 items-center text-fg-muted hover:text-fg sm:min-h-0">Teklif formu</NuxtLink></li>
            <li><NuxtLink to="/blog" class="inline-flex min-h-11 items-center text-fg-muted hover:text-fg sm:min-h-0">Blog</NuxtLink></li>
            <li v-for="s in yuda.business.social" :key="s.url">
              <a :href="s.url" :aria-label="`${s.site}: ${s.name}`" target="_blank" rel="noopener me" class="inline-flex min-h-11 items-center text-fg-muted hover:text-fg sm:min-h-0">{{ s.name }}</a>
            </li>
          </ul>
        </div>
      </div>
      <div class="flex flex-col gap-3 border-t border-border py-6 text-sm text-fg-muted sm:flex-row sm:justify-between">
        <p>© {{ year }} Yuda. Tüm hakları saklıdır.</p>
        <div class="flex flex-wrap gap-x-6 sm:gap-x-4">
          <NuxtLink to="/sartlar" class="inline-flex min-h-11 items-center hover:text-fg sm:min-h-0">Kullanım şartları</NuxtLink>
          <NuxtLink to="/gizlilik" class="inline-flex min-h-11 items-center hover:text-fg sm:min-h-0">Gizlilik ve KVKK</NuxtLink>
          <button v-if="yuda.analytics.measurementId" type="button" class="inline-flex min-h-11 items-center hover:text-fg sm:min-h-0" @click="reopen">Çerez tercihleri</button>
        </div>
      </div>
    </UiContainer>
  </footer>
</template>
