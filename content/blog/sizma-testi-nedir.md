---
title: "Sızma Testi Nedir, Hangi İşletmeye Gerekir?"
description: "Sızma testi nedir, zafiyet taramasından farkı ne, hangi işletme yaptırmalı? Test türleri, aşamalar ve iyi bir raporda olması gerekenler."
date: "2026-12-23"
keyword: "sızma testi nedir"
category: "isletmeler-icin"
tags: ["siber güvenlik", "sızma testi", "web sitesi güvenliği"]
cover: "/images/blog/sizma-testi-nedir.webp"
coverAlt: "Sızma testi nedir yazısının kapak görseli"
author: "Yuda"
relatedServices: ["siber-guvenlik"]
---

**Sızma testi (penetrasyon testi), bir sistemin sahibinin yazılı izniyle, gerçek bir saldırgan gibi denenmesidir.** Amaç, açıkları kötü niyetli biri bulmadan önce bulmak, ne kadar zarar verebileceklerini göstermek ve nasıl kapatılacağını raporlamaktır. İngilizcesi "penetration test", kısaca "pentest"tir.

İzin bu tanımın en önemli parçasıdır. Aynı işlemler izinsiz yapıldığında test değil, suçtur.

## Sızma testi ile zafiyet taraması aynı şey mi?

Değil. İkisi sık karıştırılır ve bazen tarama raporu "sızma testi" diye satılır.

| | Zafiyet taraması | Sızma testi |
|---|---|---|
| Kim yapar? | Otomatik araç | Araç kullanan bir uzman |
| Ne bulur? | Bilinen açıklar, eski sürümler | Bunlara ek olarak yetki ve iş mantığı hataları |
| Sonuç | Uzun liste, yanlış alarmlar olabilir | Doğrulanmış bulgular ve etkileri |
| Sıklık | Sık, düzenli yapılabilir | Büyük değişiklikten sonra ya da belirli aralıklarla |

Bir örnek: Müşteri, adres çubuğundaki sipariş numarasını değiştirince başkasının siparişini görebiliyor. Sayfa hatasız açıldığı için otomatik araç bunu çoğu zaman fark etmez. Bir insan ise ilk denediği şeylerden biri olarak bunu dener. Bu açık türüne **IDOR** denir.

## Test türleri

- **Siyah kutu (black box):** Test ekibine yalnızca site adresi verilir. Dışarıdan gelen bir saldırganı taklit eder. Zamanın bir kısmı keşfe gider.
- **Gri kutu (grey box):** Ekibe deneme hesabı ve temel bilgiler verilir. Üyelik, müşteri paneli veya yönetim ekranı olan sistemler için genellikle en verimli seçenektir.
- **Beyaz kutu (white box):** Kaynak kod ve mimari de paylaşılır. En derin incelemedir, daha çok zaman ister.

Kapsam da ayrıca seçilir: web sitesi, mobil uygulama, API, iç ağ ya da çalışanlara yönelik sosyal mühendislik testi.

## Sızma testi nasıl yapılır?

1. **Kapsam ve yazılı izin:** Hangi adresler, hangi tarihler, hangi yöntemler yasak. Acil durumda aranacak kişi de belirlenir.
2. **Keşif:** Kullanılan teknolojiler, alt alan adları ve dışarıya açık servisler çıkarılır.
3. **Açık arama:** Giriş, yetkilendirme, formlar, dosya yükleme ve API'ler denenir. Web uygulamalarında [OWASP test rehberi](https://owasp.org/www-project-web-security-testing-guide/) yaygın bir başvuru kaynağıdır.
4. **Doğrulama:** Açığın gerçek olduğu, sisteme zarar vermeden gösterilir.
5. **Rapor:** Bulgular risk sırasıyla yazılır.
6. **Tekrar kontrol:** Düzeltmelerden sonra açıkların kapandığı doğrulanır.

Son adım sık atlanır. Oysa tekrar kontrol yapılmadan testin işe yarayıp yaramadığını bilemezsiniz.

## Hangi işletmenin ihtiyacı var?

Şu sorulardan birine "evet" diyorsanız ciddi düşünün:

- Sitenizde **üyelik, sipariş veya ödeme** var mı?
- Müşteri, hasta ya da misafir bilgisi saklıyor musunuz?
- Size özel yazılmış bir **panel, API veya mobil uygulama** kullanıyor musunuz?
- Site bir gün kapalı kalsa para kaybeder misiniz?
- Bir müşteri, banka veya iş ortağı sizden güvenlik raporu istiyor mu?

Beş sayfalık, formu bile olmayan bir tanıtım siteniz varsa kapsamlı sızma testi büyük olasılıkla gereksiz bir masraftır. Önce güncellemeler, güçlü parola, iki adımlı doğrulama ve yedek gelmelidir. WordPress kullanıyorsanız [hacklenme belirtileri yazımızdaki](/blog/wordpress-hacklendi-mi/) koruma adımlarıyla başlayın.

## İyi bir raporda ne olmalı?

- Yöneticinin anlayacağı bir sayfalık özet.
- Her bulgu için risk seviyesi ve **işinize etkisi**.
- Açığı tekrar oluşturma adımları ve kanıt.
- Geliştiricinin uygulayabileceği çözüm önerisi.
- Nelerin test edildiği ve **nelerin edilmediği**.

Yüzlerce sayfalık, araçtan çıktığı gibi gönderilmiş bir rapor kaliteli bir test yapıldığını göstermez. Teklif alırken kişisel bilgileri silinmiş örnek bir rapor isteyin.

## Yasal tarafı

Türk Ceza Kanunu'nun 243. maddesi bir bilişim sistemine hukuka aykırı girmeyi, 244. maddesi sistemi engellemeyi ve verileri bozmayı suç sayar. Bu yüzden test başlamadan önce kapsamı, tarihleri ve yetkiyi gösteren yazılı bir izin belgesi imzalanır.

Siteniz başkasının sunucusunda çalışıyorsa barındırma firmasının test kurallarını da kontrol edin. Testte kişisel veri görülebileceği için gizlilik sözleşmesi de yapılmalıdır.

Bazı sektörlerde sızma testi mevzuatla zorunludur ve testi yapacak firmada belge aranabilir. Bankacılık, enerji gibi düzenlemeye tabi bir alandaysanız önce kendi kurumunuzun kurallarına bakın.

## Ne sıklıkla yapılmalı?

Tek bir doğru yoktur. Pratik bir kural: önemli bir değişiklikten sonra (yeni ödeme sistemi, yeni panel, altyapı taşınması) ve değişiklik olmasa bile yılda bir kez. Aradaki dönemde otomatik tarama ve düzenli güncelleme yapılır.

## Sızma testi mi, bug bounty mi?

Sızma testinde belirli bir ekip, belirli sürede, anlaşılan kapsamı inceler ve rapor verir. Bug bounty'de ise birçok araştırmacı süresiz olarak açık arar ve bulduğu açık için ödül alır. Küçük ve orta ölçekli işletmeler için başlangıç noktası genellikle sızma testidir. Diğer yöntemi [bug bounty nedir](/blog/bug-bounty-nedir/) yazımızda anlattık.

## Sık sorulan sorular

### Sızma testi siteme zarar verir mi?

Kurallı yapılan test hizmeti aksatmayacak şekilde planlanır. Yine de risk sıfır değildir. Testten önce yedek alın ve mümkünse canlı sistemin kopyası üzerinde çalışılmasını isteyin.

### Sızma testi ne kadar sürer?

Kapsama bağlıdır. Küçük bir web uygulaması birkaç iş gününde incelenebilir; birden fazla uygulama ve API içeren sistemlerde süre haftaları bulabilir.

### Testten geçen site hacklenemez mi?

Hayır, böyle bir garanti verilemez. Test, yapıldığı tarihteki durumu gösterir. Riski azaltır, sıfırlamaz.

Siteniz veya uygulamanız için kapsam belirlemek isterseniz [siber güvenlik ve sızma testi](/hizmetler/siber-guvenlik/) sayfamızda neleri test ettiğimizi ve nasıl raporladığımızı görebilirsiniz.
