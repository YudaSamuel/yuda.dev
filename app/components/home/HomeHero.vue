<template>
  <section id="hero" aria-labelledby="hero-baslik">
    <UiContainer>
      <div class="mx-auto max-w-3xl pb-14 pt-16 text-center sm:pb-16 sm:pt-24">
        <h1 id="hero-baslik" class="text-[2.75rem] font-semibold leading-[1.04] sm:text-6xl lg:text-7xl">
          Antalya Yazılım ve Web Tasarım
        </h1>
        <p class="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
          İşletmenize müşteri getiren web siteleri, iş yükünüzü azaltan özel yazılımlar ve güvenliği test edilmiş sistemler kuruyoruz.
        </p>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <UiButton to="/iletisim" size="lg">Ücretsiz teklif al</UiButton>
          <UiButton to="/hizmetler" size="lg" variant="secondary">Hizmetleri incele</UiButton>
        </div>
      </div>
    </UiContainer>
    <HomeInterfaceWall />
  </section>
</template>
