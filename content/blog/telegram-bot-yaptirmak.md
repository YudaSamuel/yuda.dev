---
title: "Telegram Bot Yaptırmak: Fiyat, Süre ve Süreç Rehberi"
description: "Telegram bot yaptırmak isteyenler için rehber: botlar neler yapabilir, fiyatı ne belirler, süreç nasıl işler ve geliştiriciye neler sorulmalı."
date: "2026-12-07"
updated: "2026-12-28"
keyword: "telegram bot yaptırmak"
category: "isletmeler-icin"
tags: ["telegram", "bot", "otomasyon"]
cover: "/images/blog/telegram-bot-yaptirmak.webp"
coverAlt: "Telegram bot yaptırmak rehberinin kapak görseli"
author: "Yuda"
relatedServices: ["yazilim-gelistirme"]
---

Telegram bot yaptırmak isteyenlerin ilk sorusu hep aynı: ne kadar tutar? Dürüst cevap, botun arkasında ne olduğuna bağlı. Sabit üç soruya cevap veren bir bot birkaç günlük iştir. Sipariş alan, stok düşen, ödeme kabul eden bir bot ise sohbet penceresine sığdırılmış küçük bir yazılım projesidir.

Telegram'ın kendisi sizden para almaz. Botların kullandığı Bot API ücretsizdir. Ödediğiniz şey yazılım, sunucu ve bakımdır.

## Botlar gerçekte ne işe yarıyor?

En çok işe yarayanlar genellikle en sade olanlar. Yeni sipariş geldiğinde ekibin grubuna mesaj atan, sunucu durduğunda haber veren ya da her akşam günlük ciroyu yazan bir bot, müşterinin hiç görmediği ama her gün kullanılan bir araçtır.

Müşteriye dönük tarafta randevu, sipariş ve destek botları var. Müşteri menüden seçim yapar, tarih belirler, bot kaydı sisteminize işler. Cevaplayamadığı soruda konuşmayı bir çalışana devretmesi gerekir; devretmeyen botlar insanı çileden çıkarır.

Gruplar için de ayrı bir tür var: yeni üyeyi karşılayan, spam mesajı silen, kuralı hatırlatan yönetim botları.

Sohbet yetmediğinde Telegram'ın **Mini App** özelliği devreye giriyor. Bu, Telegram'dan çıkmadan açılan bir web sayfası. Ürün kataloğu veya uzun bir form için düğmelerle dolu bir sohbetten çok daha rahat.

## Telegram bot fiyatı neye göre değişir?

| | Basit bot | Kapsamlı bot |
|---|---|---|
| Akış | Birkaç komut, hazır cevap | Çok adımlı menü, form |
| Kayıt | Yok | Kullanıcı, sipariş, stok |
| Yönetim | Yok | Panel ve raporlar |
| Bağlantı | Yok | Site, CRM, ödeme |

Yurt dışındaki serbest çalışan sitelerinde basit botlar 100–200 dolar, panel ve ödeme içerenler 300–500 dolardan başlayan ilanlarla sunuluyor ([Contra'daki bir örnek](https://contra.com/s/PbMlFL7X-telegram-bot)). Bunlar bizim fiyatlarımız değil, piyasaya dair bir fikir. İlanlarda genellikle yazmayan iki kalem var: botun çalışacağı sunucu ve sonraki aylarda çıkacak küçük değişiklikler. Teklif alırken ikisini de ayrıca sorun.

## İş nasıl ilerler?

Önce akış yazılır. Kullanıcı "merhaba" dediğinde ne görecek, yanlış tarih yazarsa ne olacak, siparişi yarıda bırakırsa ne olacak? Bunları kâğıt üzerinde değiştirmek beş dakika sürer, kod yazıldıktan sonra değiştirmek günler alabilir.

Sonra bot hesabı açılır. Telegram bunun için **@BotFather** adlı resmi botu kullanıyor. BotFather size bir **token** verir. Bu token botun anahtarıdır; eline geçiren herkes bot adına mesaj atabilir. O yüzden hesabı geliştirici değil siz açın.

Geliştirme aşamasında bir teknik karar var: Telegram yeni mesajları sunucunuza kendisi mi bildirecek (webhook), yoksa bot düzenli aralıklarla mı soracak? İkisi de çalışır. İşletme botlarında genellikle webhook tercih edilir, çünkü boş yere sorgu göndermez.

Son adım, botu bozmaya çalışmaktır. Hatalı giriş yapın, iki telefondan aynı anda sipariş verin, ödeme sırasında interneti kapatın. Müşterileriniz bunların hepsini yapacak.

## Anlaşmadan önce sorulacaklar

- BotFather hesabı ve token kimin üzerinde olacak?
- Kaynak kodu teslim ediyor musunuz?
- Bot hangi sunucuda çalışacak, faturası kime gelecek?
- Bot durursa bunu kim, nasıl öğrenecek?
- Telefon numarası ve isim tutuluyorsa KVKK metni hazır mı?
- Üç ay sonra bir düğme eklemek istersem ne ödeyeceğim?

İlk soruya "bizim üzerimizde" cevabı alırsanız orada durun. Geliştiriciyle yollarınız ayrıldığında bot da onunla gider.

## Telegram mı, WhatsApp mı?

Müşterileriniz WhatsApp'taysa Telegram botu onları taşımaz. Türkiye'de geniş kitleye ulaşmak için çoğu işletmenin ilk durağı WhatsApp Business olmalı.

Telegram ise kural ve ücret bakımından daha serbesttir: mesaj başına ödeme yoktur, menü ve düğme kurmak kolaydır. Ekip içi bildirimler, topluluk grupları ve dijital ürün satışı için bu yüzden daha uygun. İkisini birlikte kullanan da çok: müşteriyle WhatsApp'ta konuşup siparişi ekibe Telegram'dan düşürmek gibi.

Bir de yapılmaması gerekenler var. İzinsiz toplu mesaj atan botları Telegram kapatır. Üstelik bot, kendisine ilk mesajı atmamış birine yazamaz. "Binlerce kişiye mesaj atan bot" vaadi duyarsanız, satılan şey kapanacak bir hesaptır.

## Ödeme alınabiliyor mu?

Evet. Dijital ürün ve hizmetlerde Telegram kendi birimi olan **Telegram Stars** ile ödeme alınmasını istiyor; ayrıntılar [resmi belgede](https://core.telegram.org/bots/payments-stars). Fiziksel ürünlerde desteklenen ödeme sağlayıcılarına bağlanılıyor. Script veya lisans satacaksanız bot, satış sonrası anahtarı da otomatik gönderebilir. Bunun mantığını [yazılım lisans sistemi](/blog/lisans-sistemi-nedir/) yazısında bulabilirsiniz.

Aklınızdaki botu iki üç cümleyle anlatmanız fiyat konuşmak için yeterli. Bu işleri [özel yazılım geliştirme](/hizmetler/yazilim-gelistirme/) kapsamında yapıyoruz.
