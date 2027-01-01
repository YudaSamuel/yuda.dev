---
title: "Telegram Bot Token Nasıl Alınır, Sızarsa Ne Olur?"
description: "BotFather'dan Telegram bot token alma, çalışıp çalışmadığını test etme, chat ID bulma ve sızan token'ı iptal etme. Adım adım, kısa anlatım."
date: "2027-01-07"
keyword: "telegram bot token nasıl alınır"
category: "gelistiriciler-icin"
tags: ["telegram", "bot", "token"]
cover: "/images/blog/telegram-bot-token-nasil-alinir.webp"
coverAlt: "Telegram bot token nasıl alınır yazısının kapak görseli"
author: "Yuda"
relatedServices: ["yazilim-gelistirme"]
---

Telegram'da **@BotFather** hesabını açın, `/newbot` yazın, bota bir isim ve sonu `bot` ile biten bir kullanıcı adı verin. Son mesajında size token'ı verir. Hepsi bir dakika.

Mavi tik işaretine dikkat edin. Arama sonuçlarında BotFather'a benzeyen sahte hesaplar çıkabiliyor.

## Token neye benzer?

```text
123456789:AAExampleExampleExampleExampleExample
```

İki noktanın solu botun numarası, sağı gizli anahtar. İkisi birlikte botun parolası gibi çalışır. Elinde bu metin olan kişi bot adına mesaj gönderebilir ve bota yeni gelen mesajları okuyabilir. Ayrıca kullanıcı adı ya da onay kodu sorulmaz.

## Çalışıyor mu?

Tarayıcıya şunu yapıştırın, `TOKEN` yerine kendinizinkini yazın:

```text
https://api.telegram.org/botTOKEN/getMe
```

`"ok": true` ve botunuzun adı geliyorsa token doğru. `401 Unauthorized` görüyorsanız token yanlış kopyalanmış ya da iptal edilmiştir. En sık hata, `bot` kelimesiyle token arasına boşluk ya da eğik çizgi koymak; ikisi bitişik yazılır.

## Chat ID nasıl bulunur?

Mesajı kime göndereceğinizi bu numara belirler. Önce botunuza kendi hesabınızdan bir mesaj atın, çünkü bot kendisine hiç yazmamış birine ulaşamaz. Ardından şu adresi açın:

```text
https://api.telegram.org/botTOKEN/getUpdates
```

Gelen metinde `"chat":{"id":...}` kısmındaki sayı chat ID'dir. Gruplarda bu sayı eksi işaretiyle başlar; eksiyi silmeyin.

Sonuç boş dönüyorsa iki ihtimal var. Ya bota henüz mesaj atılmadı ya da botta bir webhook tanımlı. Webhook açıkken `getUpdates` çalışmaz.

## Eski botun token'ını bulmak

BotFather'a `/mybots` yazın, botu seçin, **API Token** düğmesine basın. Botu başka bir Telegram hesabıyla açtıysanız bu listede görünmez. Bot hangi hesapla oluşturulduysa token'ı da yalnızca o hesap görür. Botu bir geliştirici sizin adınıza kurduysa hesabın kimde olduğunu şimdi sorun.

## Token sızarsa

GitHub'a yüklediyseniz, ekran görüntüsünde paylaştıysanız ya da bir gruba yapıştırdıysanız sızmış sayın. Mesajı silmek yetmez. Herkese açık depoları tarayan otomatik botlar var ve bunlar sizden hızlı.

1. BotFather'da `/revoke` yazın, botu seçin. Eski token o anda ölür, yenisi verilir.
2. Yeni token'ı sunucudaki ayara yazıp botu yeniden başlatın.
3. `getWebhookInfo` ile botun webhook adresine bakın. Tanımadığınız bir adres varsa mesajlarınız oraya gidiyordu demektir.
4. Bot kullanıcılardan telefon ya da adres topluyorsa neyin görülmüş olabileceğini not edin.

Botun kendisi, kullanıcı adı ve üyeleri bundan etkilenmez.

## Bir daha sızmasın diye

Token'ı koda yazmayın. Ortam değişkeninde tutun:

```js
const token = process.env.TELEGRAM_BOT_TOKEN
```

Değeri `.env` dosyasına koyun, o dosyayı da `.gitignore` içine ekleyin. Bunu ilk commit'ten önce yapın. Sonradan silinen dosya Git geçmişinde durmaya devam eder, o durumda yine token'ı yenilemek gerekir.

Token'ı tarayıcıda çalışan JavaScript'e de koymayın. Sitenizin kaynağını açan herkes görür. Form bildirimi gibi işlerde araya küçük bir sunucu kodu girmeli; form sunucuya gider, Telegram'a mesajı sunucu atar.

## Sonraki adım

Kendinize bildirim atan bir bot için buraya kadarki bilgi yeterli. Sipariş alan ya da panele bağlanan bir şey düşünüyorsanız [Telegram bot yaptırmak](/blog/telegram-bot-yaptirmak/) yazısında fiyatı neyin belirlediğini bulursunuz. Bu botları [özel yazılım](/hizmetler/yazilim-gelistirme/) kapsamında geliştiriyoruz, hesabı ve token'ı da baştan müşterinin üzerine açtırıyoruz.
