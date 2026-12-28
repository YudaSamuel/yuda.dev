---
title: "Yazılım Lisans Sistemi Nedir, Neden Gerekir?"
description: "Sattığınız script ve temaların izinsiz dağıtılmasını nasıl önlersiniz? Lisans sistemlerinin çalışma mantığı, sık yapılan hatalar ve dikkat edilecekler."
date: "2026-11-20"
updated: "2026-12-28"
keyword: "yazılım lisans sistemi"
category: "gelistiriciler-icin"
tags: ["lisans", "script", "güvenlik"]
cover: "/images/blog/lisans-sistemi-nedir.webp"
coverAlt: "Yazılım lisans sistemi nedir yazısı kapak görseli"
author: "Yuda"
relatedProducts: ["lisans-sistemi"]
relatedServices: ["yazilim-gelistirme"]
---

Bir script yazdınız, sattınız, iki hafta sonra aynı dosya bir forumda bedava dağıtılıyor. Script, tema ya da eklenti satan hemen herkes bunu bir kez yaşar. Lisans sistemi bu sorunu yok etmez, ama kopyalamayı zahmetli hale getirir ve kimin neyi kullandığını görmenizi sağlar.

Yazılım satan değil kullanan taraftaysanız ve "programım lisanslı mı" diye merak ediyorsanız doğru yazı [lisanslı yazılım nedir](/blog/lisansli-yazilim-nedir/).

## Lisans sistemi nedir?

Yazılımın yalnızca parasını ödeyen kişide çalışmasını sağlayan doğrulama düzeneğidir. Müşteri satın aldığında ona özel bir **lisans anahtarı** üretilir. Yazılım kurulurken ve sonra ara sıra bu anahtarı sizin sunucunuza sorar: geçerli mi, hangi alan adı için verilmiş? Cevap olumsuzsa program çalışmaz ya da sınırlı çalışır.

## Neden gerekir?

Akla ilk gelen gelir kaybı. Bir süre kullananlar başka bir faydayı daha çok seviyor: destek. "Çalışmıyor" diye yazan birinin gerçekten müşteriniz olup olmadığını, hangi sürümü hangi sitede kullandığını saniyeler içinde görürsünüz. Güncellemeleri yalnızca lisansı geçerli olanlara açabilirsiniz. Yıllık ödeme ya da alan adı başına ücret gibi modeller de ancak böyle mümkün.

## Dört klasik hata

**Kontrolü tek yere koymak.** Bütün kontrol tek bir fonksiyondaysa kırmak isteyen kişi o satırı siler, iş biter. Kontrolleri ürünün akışına yayın.

**Sunucunun cevabına inanmak.** Yazılım "geçerli" yazan her cevabı kabul ediyorsa birisi sahte bir lisans sunucusu kurup hep "geçerli" dedirtir. Cevapları dijital olarak imzalayın; yazılım imzası tutmayan cevabı çöpe atsın.

**Sunucunun çökebileceğini unutmak.** Bir pazar sabahı lisans sunucunuz durur ve parasını ödemiş bütün müşterilerinizin sitesi kapanır. Korsanın veremeyeceği zararı kendinize verirsiniz. Birkaç günlük tolerans süresi koyun.

**Müşteriyi şüpheli gibi davranmak.** Alan adı değiştiren biri lisansını panelden kendisi taşıyabilmeli. Size e-posta atıp iki gün beklemek zorunda kalan müşteri, bir sonraki ürününüzü almaz.

Baştan kabul etmekte fayda var: yeterince uğraşan biri her lisans sistemini kırar. Hedef onu durdurmak değil, uğraşmaya değmez hale getirmek.

## Hangi lisans modeli?

| Model | Nasıl işler | Kime uyar |
|---|---|---|
| Tek ödeme, tek alan adı | Bir kez ödenir, bir sitede çalışır | Tema ve script satanlar |
| Tek ödeme, süreli güncelleme | Ürün kalıcı, güncelleme 6–12 ay | Sık geliştirilen ürünler |
| Yıllık abonelik | Yenilenmezse kısıtlanır | Sürekli destek gerektirenler |
| Ajans lisansı | Birden çok sitede kullanılır | Müşterisi için kurulum yapanlar |

Yeni başlıyorsanız ilk satırdan gidin. Anlatması kolay, iadesi kolay.

Modeli seçtikten sonra satış sayfasına açıkça yazın: kaç site, ne kadar güncelleme, taşınabilir mi? Bu üç cevap yazılı değilse her biri size e-posta olarak döner.

## Kendiniz yazacaksanız

- Anahtarlar rastgele üretilsin, sıra numarası olmasın.
- Alan adına bağlayın, ama test ortamı için pay bırakın.
- Aynı anahtarın kaç yerde kullanıldığını kaydedin. Kırk farklı alan adından gelen istek size bir şey söylüyor.
- İade yaptığınızda lisansı tek tıkla iptal edebilin.
- Sunucunuza alan adı ve sürüm dışında veri göndermeyin. Gönderiyorsanız gizlilik metninize yazın.

## Yazmalı mı, almalı mı?

Anahtar üretip kontrol eden basit bir şey bir akşamda yazılır. Panel, iptal, alan adı taşıma, imzalı cevap ve kayıt eklenince aynı iş haftalara yayılır. Asıl ürününüz lisans sistemi değilse o haftaları ürününüze harcamak çoğu zaman daha kârlı.

Bu parçaları hazır isteyenler için [Lisans Sistemi](/urunler/lisans-sistemi/) scriptini satıyoruz. Ürününüz alışılmadık bir yapıdaysa [özel yazılım](/hizmetler/yazilim-gelistirme/) olarak ona göre de uyarlayabiliriz.
