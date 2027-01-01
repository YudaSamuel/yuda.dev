---
title: "Otel Wi-Fi'ı Girdiğim Siteleri Görebilir mi?"
description: "Otel Wi-Fi'ında hangi siteye girdiğiniz görülebilir, sayfada ne yaptığınız görülmez. Gizli sekme, VPN ve sahte ağlar hakkında net cevaplar."
date: "2027-01-02"
keyword: "otel wifi girdiğim siteleri görebilir mi"
category: "isletmeler-icin"
tags: ["wifi", "siber güvenlik", "otel"]
cover: "/images/blog/otel-wifi-girdigim-siteleri-gorebilir-mi.webp"
coverAlt: "Otel Wi-Fi'ı girdiğim siteleri görebilir mi yazısının kapak görseli"
author: "Yuda"
relatedServices: ["siber-guvenlik"]
---

Otel, hangi sitelere girdiğinizi görebilir. O sitelerde ne yaptığınızı, hangi sayfayı açtığınızı ya da ne yazdığınızı göremez.

Bunun nedeni HTTPS, yani adres çubuğundaki kilit. Bağlantının içi şifrelidir ama nereye gittiği tam olarak gizli değildir. Zarfın üstündeki adresi okuyup mektubu okuyamamak gibi.

## Otel neyi görür, neyi görmez?

| Görebilir | Göremez |
|---|---|
| Girdiğiniz sitenin adı (ör. `banka.com`) | Açtığınız sayfa, arattığınız kelime |
| Ne zaman bağlandığınız, ne kadar veri kullandığınız | Parolanız, mesajlarınız |
| Telefonunuzun ağdaki adı ve numarası (MAC adresi) | Fotoğraflarınız, dosyalarınız |

Sitenin adı iki yerden belli olur. Telefonunuz adresi bulmak için ağdaki DNS sunucusuna sorar, bir de bağlantı kurulurken site adı çoğu zaman açık gönderilir. Uygulamalar için de aynısı geçerli. WhatsApp kullandığınız anlaşılır, ne yazdığınız anlaşılmaz.

"Görebilir" ile "bakıyor" da aynı şey değil. Otellerin çoğunda bu kayıtlara kimse oturup bakmaz; bir sorun olduğunda ya da resmi bir talep geldiğinde açılırlar.

## Gizli sekme işe yarar mı?

Bu konuda yaramaz. Gizli sekme, geçmişi kendi telefonunuza kaydetmez. Ağdan geçen trafik aynı kalır. Telefonunuzu eline alan biri için faydalı, otelin ağı için hiçbir etkisi yok.

## Neden telefon numaranızı istiyorlar?

Çoğunlukla mevzuat yüzünden. Toplu internet kullanımıyla ilgili [2017 tarihli yönetmelik](https://www.resmigazete.gov.tr/eskiler/2017/04/20170411-3.htm), internet sunan yerlerden erişim kayıtlarını iki yıl saklamasını istiyor. Kamuya açık alanlarda kullanıcının SMS gibi bir yöntemle tanımlanmasından da söz ediyor. Saklanan kayıtlar arasında size verilen IP adresi, bağlantı saatleri ve cihazınızın MAC adresi var.

Yani SMS kodu istenmesi tek başına kötü bir işaret değil. Giriş ekranı sizden kart bilgisi, e-posta parolası ya da bir uygulama indirmenizi istiyorsa orada durun.

## Asıl risk otel değil, sahte ağ

Lobide "Otel_Misafir" diye bir ağ var. Yanındaki "Otel_Misafir_5G" otele mi ait? Bunu anlamanın yolu resepsiyona sormak. Saldırgan aynı isimle bir ağ açabilir ve telefonlar tanıdıkları isme kendiliğinden bağlanır.

Şu alışkanlıklar çoğu sorunu baştan önler:

- Ağın tam adını resepsiyondan öğrenin.
- Tarayıcı "bağlantınız gizli değil" diye uyarırsa devam etmeyin. Evde bazen önemsizdir, otelde değildir.
- Bankacılık işlemini mobil veriyle yapın. Birkaç megabayt harcar.
- Ayrılırken ağı telefondan silin, yoksa bir sonraki benzer isme de bağlanır.

## VPN almalı mıyım?

VPN açtığınızda otel yalnızca bir VPN sunucusuna bağlandığınızı görür. Site adları da gizlenir. Karşılığında bu bilgiyi VPN şirketi görebilir hale gelir, yani güveni ortadan kaldırmaz, başkasına taşırsınız.

Sık seyahat edip otel ağında çalışıyorsanız tanınmış ve ücretli bir VPN mantıklı. Tatilde haberlere bakmak için şart değil. Ücretsiz VPN'lerden uzak durun; parayı bir yerden kazanıyorlar ve bu genellikle sizin verinizdir.

İnternette bu soruyu arattığınızda çıkan cevapların büyük kısmını VPN satan firmalar yazıyor. Okurken aklınızda olsun.

## İş bilgisayarınız varsa

Burada iki ayrı göz var. Otel yukarıdaki kadarını görür. Şirketiniz ise bilgisayara kurduğu yönetim yazılımı nedeniyle çok daha fazlasını görebilir, hem de hangi ağda olursanız olun.

## Otel işletiyorsanız

Misafir ağı ile kasa, rezervasyon programı ve kameraların olduğu ağ ayrı olmalı. Aynı ağdaysa lobideki bir misafir, resepsiyon bilgisayarına ulaşmayı deneyebilir. Misafirlerin birbirinin cihazını görmemesi için erişim noktalarında "istemci izolasyonu" ayarını da açtırın.

Ağın gerçekten ayrı olup olmadığını dışarıdan birinin denemesi en iyisi. Bunu [sızma testi](/hizmetler/siber-guvenlik/) sırasında misafir gibi bağlanıp kontrol ediyoruz.
