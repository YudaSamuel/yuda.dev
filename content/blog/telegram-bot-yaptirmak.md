---
title: "Telegram Bot Yaptırmak: Fiyat, Süre ve Süreç Rehberi"
description: "Telegram bot yaptırmak isteyenler için rehber: botlar neler yapabilir, fiyatı ne belirler, süreç nasıl işler ve geliştiriciye neler sorulmalı."
date: "2026-12-07"
keyword: "telegram bot yaptırmak"
category: "isletmeler-icin"
tags: ["telegram", "bot", "otomasyon"]
cover: "/images/blog/telegram-bot-yaptirmak.webp"
coverAlt: "Telegram bot yaptırmak rehberinin kapak görseli"
author: "Yuda"
relatedServices: ["yazilim-gelistirme"]
---

**Telegram bot yaptırmak**, işletmenizin Telegram üzerinden otomatik çalışan bir asistana sahip olması demektir: sipariş almak, randevu vermek, müşteriye bildirim göndermek, sık sorulan soruları yanıtlamak veya bir grubu yönetmek gibi işleri 7/24, insan müdahalesi olmadan yapar. Bot, Telegram'ın ücretsiz **Bot API**'si üzerinden çalışır; size özel olan kısım, botun arkasındaki yazılım ve iş kurallarıdır.

Bu yazıda bir Telegram botunun neler yapabileceğini, fiyatı neyin belirlediğini, geliştirme sürecinin adımlarını ve bir geliştiriciyle anlaşmadan önce sormanız gereken soruları anlatıyoruz.

## Telegram botu neler yapabilir?

Telegram botları, sohbet penceresinde çalışan küçük uygulamalardır. İşletmeler için en yaygın kullanım alanları şunlardır:

- **Sipariş ve rezervasyon:** Müşteri menüden ürün seçer, tarih ve saat belirler, bot siparişi sisteminize kaydeder.
- **Bildirim ve hatırlatma:** Kargo durumu, randevu hatırlatması, stok uyarısı veya yeni sipariş bildirimi.
- **Müşteri desteği:** Sık sorulan soruları cevaplar, çözemediği durumda konuşmayı bir çalışana aktarır.
- **Grup ve kanal yönetimi:** Yeni üyeleri karşılar, spam mesajları siler, kurallara uymayanları uyarır.
- **İç operasyon:** Ekibinize günlük satış raporu, sunucu uyarısı veya form başvurusu gönderir.
- **Ödeme:** Telegram, dijital ürün ve hizmetlerin satışında **Telegram Stars** ile ödemeyi destekler. Fiziksel ürünler için ise desteklenen ödeme sağlayıcılarıyla çalışılır.
- **Entegrasyon:** Web sitenize, e-ticaret altyapınıza, CRM'inize veya Google E-Tablolar'a bağlanır.

Botlar ayrıca **Mini App** denen, Telegram içinde açılan web arayüzleri de sunabilir. Böylece kullanıcı uygulama indirmeden ürün kataloğunda gezinebilir veya form doldurabilir.

## Telegram bot yaptırmanın fiyatını ne belirler?

Bir Telegram botunun fiyatı tek bir rakam değildir; aşağıdaki kalemlere göre değişir:

| Etken | Basit bot | Kapsamlı bot |
|---|---|---|
| Akış | Birkaç sabit komut ve cevap | Çok adımlı menüler, form, kullanıcı oturumu |
| Veri | Veritabanı yok | Kullanıcı, sipariş, stok kayıtları |
| Yönetim | Yok | Yönetim paneli, raporlar |
| Entegrasyon | Yok | Web sitesi, ödeme, CRM, harici API |
| Ödeme | Yok | Telegram Stars veya ödeme sağlayıcısı |
| Dil | Tek dil | Çok dilli |
| Bakım | Kurulup bırakılır | Sunucu, güncelleme ve destek |

Referans olması için: uluslararası serbest çalışan platformlarındaki ilanlarda basit botlar genellikle **100–200 dolar**, yönetim paneli ve ödeme içeren botlar ise **300–500 dolardan başlayan** fiyatlarla listeleniyor (örnek: [Contra'daki Telegram bot ilanları](https://contra.com/s/PbMlFL7X-telegram-bot)). Bu rakamlar bir başlangıç noktasıdır; kapsam büyüdükçe fiyat da artar. En doğru fiyat, botun ne yapacağı yazılı olarak netleştikten sonra verilir.

Fiyat karşılaştırırken yalnızca geliştirme ücretine değil, **sunucu maliyetine ve bakıma** da bakın. Bot 7/24 çalışan bir yazılımdır; bir sunucuda barınması ve Telegram güncellemelerine göre zaman zaman düzenlenmesi gerekir.

## Telegram bot yaptırma süreci adım adım

1. **Keşif görüşmesi:** Botun hangi işi çözeceği, kimlerin kullanacağı ve hangi sistemlere bağlanacağı konuşulur.
2. **Akış tasarımı:** Kullanıcının göreceği her mesaj, buton ve menü bir akış şeması olarak çıkarılır. Bu aşamada onay vermek, sonradan yapılacak değişikliklerden çok daha ucuzdur.
3. **Bot hesabının oluşturulması:** Bot, Telegram'ın resmi aracı **@BotFather** üzerinden oluşturulur. BotFather, botu yönetmek için gizli bir **token** verir. Bu hesabın ve token'ın sizin adınıza açılması önemlidir.
4. **Geliştirme:** Bot yazılımı geliştirilir; mesajlar Telegram'dan ya **webhook** (Telegram'ın sunucunuza bildirim göndermesi) ya da düzenli sorgulama ile alınır. İşletmeler için webhook daha hızlı ve verimlidir.
5. **Test:** Gerçek senaryolarla denenir: hatalı giriş, yarım kalan sipariş, aynı anda çok kullanıcı.
6. **Yayın ve izleme:** Bot sunucuya kurulur, hata kayıtları ve kullanım istatistikleri izlenir.

Basit bir bildirim botu birkaç günde, yönetim paneli ve entegrasyon içeren bir bot ise birkaç haftada tamamlanabilir. Süreyi en çok, entegrasyon yapılacak sistemlerin hazır olup olmaması belirler.

## Geliştiriciye sormanız gereken 7 soru

- **Bot hesabı ve token kimde olacak?** BotFather hesabı sizin Telegram hesabınızda olmalı; geliştirici ayrılsa bile bot sizde kalır.
- **Kaynak kodu teslim ediliyor mu?** Sözleşmede kaynak kodunun size ait olacağı yazmalı.
- **Bot nerede çalışacak, sunucu kimin adına?** Sunucu sizin hesabınızda değilse taşıma planı olmalı.
- **Kişisel veriler nasıl saklanıyor?** Telefon numarası, ad veya sipariş bilgisi tutuluyorsa KVKK'ya uygun saklama ve aydınlatma metni gerekir.
- **Token ve şifreler nasıl korunuyor?** Token koda gömülmemeli, ortam değişkeni gibi güvenli bir yerde tutulmalı.
- **Hata olursa haberim olacak mı?** Bot durduğunda size veya geliştiriciye otomatik uyarı gitmeli.
- **Bakım ve destek ücreti ne?** Telegram API güncellemeleri ve küçük değişiklikler için bir destek planı olmalı.

## Hangi botları yapmamak gerekir?

Telegram, toplu ve istenmeyen mesaj gönderen botlara sınırlar koyar ve bu tür hesapları kapatabilir. Kullanıcının izni olmadan reklam mesajı atan, başkalarının içeriğini izinsiz paylaşan veya kişisel veri toplayan botlar hem hesabınızı hem markanızı riske atar. İyi bir bot, kullanıcının kendi isteğiyle başlattığı ve gerçekten işine yarayan bir hizmet sunar.

## Telegram mı, WhatsApp mı?

Türkiye'de müşterilerin çoğu WhatsApp kullanıyor; bu yüzden müşteriye dönük iletişimde WhatsApp Business daha geniş kitleye ulaşır. Telegram'ın avantajı ise **Bot API'nin ücretsiz ve esnek** olmasıdır: mesaj başına ücret yoktur, menüler, butonlar ve Mini App'ler daha kolay kurulur. Bu yüzden Telegram botları özellikle iç operasyon, topluluk ve grup yönetimi, bildirim sistemleri ve teknolojiye yakın müşteri kitleleri için iyi bir seçimdir.

## Sık sorulan sorular

### Telegram bot yapmak ücretli mi?

Telegram'ın Bot API'si ücretsizdir. Ödediğiniz ücret, botun yazılımı, sunucusu ve bakımı içindir.

### Bot kendi başına mı çalışır?

Evet, bir kez kurulduktan sonra sunucuda 7/24 çalışır. Sunucu kapanırsa bot da cevap veremez; bu yüzden izleme önemlidir.

### Telegram botu ile ödeme alınabilir mi?

Dijital ürün ve hizmetlerde Telegram Stars ile ödeme alınabilir; ayrıntılar Telegram'ın [Bot Payments API belgesinde](https://core.telegram.org/bots/payments-stars) anlatılıyor. Fiziksel ürünlerde ise desteklenen ödeme sağlayıcıları kullanılır.

### Mevcut web sitem botla konuşabilir mi?

Evet. Siteniz veya paneliniz bir API sunuyorsa bot ona bağlanabilir; yoksa küçük bir ara katman yazılır.

İşletmenize özel bir Telegram botu, yönetim paneli veya entegrasyon düşünüyorsanız [özel yazılım geliştirme hizmetimizde](/hizmetler/yazilim-gelistirme/) nasıl çalıştığımızı anlattık. Bot üzerinden script veya dijital ürün satıyorsanız [yazılım lisans sistemi](/blog/lisans-sistemi-nedir/) yazımız da işinize yarayabilir.
