<script setup lang="ts">
// Decorative: small pieces of the kind of interfaces we build, with sample data.
// The whole wall is aria-hidden and holds no real controls.
const bars = [34, 46, 40, 58, 52, 70, 64, 82, 76, 100]
const rooms = [
  { room: 'Oda 204', note: '2 gece, deniz manzaralı', state: 'Giriş yaptı', on: true },
  { room: 'Oda 311', note: '4 gece, aile odası', state: 'Bekleniyor', on: false },
  { room: 'Oda 118', note: '1 gece, standart', state: 'Bekleniyor', on: false },
]
const menu = [
  { name: 'Izgara levrek', price: '₺620', on: true },
  { name: 'Kabak çiçeği', price: '₺280', on: true },
  { name: 'Günün çorbası', price: '₺160', on: false },
]
const checks = ['Giriş formu', 'Dosya yükleme', 'Yönetim paneli', 'Ödeme adımı']
const days = Array.from({ length: 30 }, (_, i) => i + 1)
const slots = ['09.30', '11.00', '14.15']
const steps = ['Ödeme alındı', 'Hazırlandı', 'Kargoya verildi']
const card = 'rounded-xl border border-border bg-card p-5 shadow-xs'
</script>

<template>
  <div class="mx-auto max-w-[84rem] px-5 sm:px-8" aria-hidden="true">
    <div class="ui-wall grid max-h-[34rem] grid-cols-1 gap-4 overflow-hidden pb-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
      <!-- Otel -->
      <div class="space-y-4">
        <div :class="card">
          <p class="font-medium">Odanızı ayırın</p>
          <p class="mt-0.5 text-fg-muted">Komisyon yok, doğrudan otelden</p>
          <div class="mt-4 grid grid-cols-2 gap-3">
            <div><p class="mb-1.5 text-xs font-medium">Giriş</p><p class="rounded-md border border-border px-3 py-2">14 Haziran</p></div>
            <div><p class="mb-1.5 text-xs font-medium">Çıkış</p><p class="rounded-md border border-border px-3 py-2">18 Haziran</p></div>
          </div>
          <p class="mb-1.5 mt-3 text-xs font-medium">Misafir</p>
          <p class="flex items-center justify-between rounded-md border border-border px-3 py-2">2 yetişkin, 1 çocuk <Icon name="lucide:chevrons-up-down" class="size-4 text-fg-muted" /></p>
          <div class="mt-4 flex justify-between border-t border-border pt-4"><span class="text-fg-muted">4 gece</span><span class="font-medium tabular-nums">₺18.400</span></div>
          <p class="mt-4 rounded-md bg-primary py-2 text-center font-medium text-primary-fg">Rezervasyon yap</p>
        </div>
        <div :class="card" class="hidden sm:block">
          <p class="font-medium">Bugünkü girişler</p>
          <ul class="mt-3 divide-y divide-border">
            <li v-for="r in rooms" :key="r.room" class="flex items-center justify-between gap-3 py-2.5">
              <span><span class="block font-medium">{{ r.room }}</span><span class="block text-xs text-fg-muted">{{ r.note }}</span></span>
              <span class="shrink-0 rounded-md px-2 py-0.5 text-xs font-medium" :class="r.on ? 'bg-primary text-primary-fg' : 'border border-border text-fg-muted'">{{ r.state }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Panel -->
      <div class="space-y-4" style="--d: 80ms">
        <div :class="card">
          <p class="text-fg-muted">Doğrudan rezervasyon</p>
          <p class="mt-1 text-3xl font-semibold tabular-nums tracking-tight">128</p>
          <div class="mt-5 flex h-28 items-end gap-1.5">
            <span v-for="(b, i) in bars" :key="i" class="flex-1 rounded-sm" :class="i === bars.length - 1 ? 'bg-brand-bright' : 'bg-placeholder'" :style="{ height: `${b}%` }" />
          </div>
          <div class="mt-2 flex justify-between text-xs text-fg-muted"><span>Ocak</span><span>Ekim</span></div>
        </div>
        <div :class="card" class="hidden sm:block">
          <div class="flex items-center gap-3">
            <span class="inline-flex size-9 items-center justify-center rounded-full bg-bg-inset"><Icon name="lucide:package" class="size-4" /></span>
            <div><p class="font-medium">Sipariş 1042</p><p class="text-xs text-fg-muted">2 ürün, kargoya hazır</p></div>
          </div>
          <ol class="mt-4 space-y-3">
            <li v-for="(s, i) in steps" :key="s" class="flex items-center gap-3">
              <span class="inline-flex size-5 items-center justify-center rounded-full" :class="i < 2 ? 'bg-primary text-primary-fg' : 'border border-border'"><Icon v-if="i < 2" name="lucide:check" class="size-3" /></span>
              <span :class="i < 2 ? '' : 'text-fg-muted'">{{ s }}</span>
            </li>
          </ol>
        </div>
      </div>

      <!-- Restoran -->
      <div class="hidden space-y-4 lg:block" style="--d: 160ms">
        <div :class="card">
          <p class="font-medium">QR menü</p>
          <p class="mt-0.5 text-fg-muted">Biten ürünü kapatın, menü anında güncellensin</p>
          <ul class="mt-4 space-y-2">
            <li v-for="m in menu" :key="m.name" class="flex items-center justify-between rounded-md border border-border px-3 py-2.5">
              <span :class="m.on ? '' : 'text-fg-muted'">{{ m.name }}</span>
              <span class="flex items-center gap-3">
                <span class="tabular-nums text-fg-muted">{{ m.price }}</span>
                <span class="flex h-5 w-9 items-center rounded-full p-0.5" :class="m.on ? 'justify-end bg-primary' : 'bg-placeholder'"><span class="size-4 rounded-full bg-card" /></span>
              </span>
            </li>
          </ul>
        </div>
        <div :class="card">
          <div class="flex items-center justify-between"><p class="font-medium">Yayın öncesi güvenlik testi</p><Icon name="lucide:shield-check" class="size-4 text-brand" /></div>
          <ul class="mt-3 space-y-2.5">
            <li v-for="c in checks" :key="c" class="flex items-center justify-between"><span>{{ c }}</span><span class="flex items-center gap-1.5 text-fg-muted"><Icon name="lucide:check" class="size-3.5" />Geçti</span></li>
          </ul>
        </div>
      </div>

      <!-- Klinik -->
      <div class="hidden space-y-4 lg:block" style="--d: 240ms">
        <div :class="card">
          <div class="flex items-center justify-between"><p class="font-medium">Haziran</p><span class="flex gap-1 text-fg-muted"><Icon name="lucide:chevron-left" class="size-4" /><Icon name="lucide:chevron-right" class="size-4" /></span></div>
          <div class="mt-3 grid grid-cols-7 gap-y-1 text-center text-xs tabular-nums">
            <span v-for="d in days" :key="d" class="mx-auto inline-flex size-8 items-center justify-center rounded-md" :class="d === 16 ? 'bg-primary font-medium text-primary-fg' : [7, 14, 21, 28].includes(d) ? 'text-fg-muted/60' : ''">{{ d }}</span>
          </div>
          <div class="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
            <span v-for="(s, i) in slots" :key="s" class="rounded-md border py-1.5 tabular-nums" :class="i === 1 ? 'border-primary font-medium' : 'border-border text-fg-muted'">{{ s }}</span>
          </div>
        </div>
        <div :class="card">
          <p class="font-medium">Yeni mesaj</p>
          <p class="mt-3 w-fit rounded-lg bg-bg-inset px-3 py-2">Hello, is Tuesday at 11:00 available?</p>
          <p class="ml-auto mt-2 w-fit rounded-lg bg-primary px-3 py-2 text-primary-fg">Yes, your appointment is booked.</p>
          <p class="mt-2 text-xs text-fg-muted">Randevu panele işlendi</p>
        </div>
      </div>
    </div>
  </div>
  <p class="pb-16 pt-4 text-center text-sm text-fg-muted">Ekranlar, kurduğumuz sistem türlerini örnek verilerle gösterir.</p>
</template>
