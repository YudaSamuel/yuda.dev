<script setup lang="ts">
const { yuda } = useAppConfig()
usePageSeo({
  title: 'Yazılım ve Web Tasarım Hizmeti',
  description: "İşletmenize özel web tasarım, yazılım geliştirme, mobil uygulama ve siber güvenlik hizmetleri. Ücretsiz teklif alın.",
})
useSchemaOrg([businessSchema(yuda.business)])
</script>

<template>
  <div>
    <HomeHero />
    <HomeServices />
    <HomeWhy />
    <HomeProcess />
    <HomeSolutions />
    <HomeProducts />
    <HomeLatestPosts />
    <HomeFaq />
    <HomeQuote />
  </div>
</template>
