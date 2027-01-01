---
title: "Mail Spam Olarak Düşüyor: SPF, DKIM, DMARC Ayarı"
description: "Kurumsal mailiniz spam olarak düşüyorsa önce SPF, DKIM ve DMARC kayıtlarına bakın. Gmail'de kontrol, örnek kayıtlar ve form maili hatası."
date: "2027-01-10"
keyword: "mail spam olarak düşüyor"
category: "isletmeler-icin"
tags: ["e-posta", "spf", "dkim"]
cover: "/images/blog/mail-spam-olarak-dusuyor.webp"
coverAlt: "Mail spam olarak düşüyor yazısının kapak görseli"
author: "Yuda"
relatedServices: ["web-tasarim", "siber-guvenlik"]
---

Teklif gönderdiniz, müşteri "gelmedi" dedi, mail spam klasöründen çıktı. Kendi alan adınızdan yazıyorsanız (`info@firmaniz.com` gibi) sebep çoğunlukla içerik değil. Alan adınız, o maili sizin gönderdiğinizi kanıtlayamıyor.

## Önce teşhis: iki dakikalık test

Kurumsal adresinizden kendi Gmail adresinize bir mail atın. Gmail'de maili açın, sağ üstteki üç noktadan **Orijinali göster** deyin. En üstte üç satır göreceksiniz:

```text
SPF:   PASS
DKIM:  PASS
DMARC: PASS
```

Üçü de PASS ise sorun teknik değil, aşağıdaki "Ayarlar doğru ama hâlâ spam" bölümüne geçin. FAIL yazan ya da hiç görünmeyen satır varsa aradığınız yer orası.

## Üç kayıt ne işe yarıyor?

**SPF**, alan adınız adına hangi sunucuların mail gönderebileceğini söyleyen listedir. **DKIM**, maile eklenen dijital imzadır ve yolda değiştirilmediğini gösterir. **DMARC** ise "bu ikisi tutmazsa maili ne yapalım?" sorusunun cevabı.

Üçü de alan adınızın DNS ayarlarına eklenen birer TXT kaydı. Alan adını nereden aldıysanız ya da DNS'i nerede yönetiyorsanız (Cloudflare, hosting paneli) oraya yazılır.

## Örnek kayıtlar

Google Workspace kullanan bir firma için SPF:

```text
v=spf1 include:_spf.google.com ~all
```

Başlangıç için DMARC, `_dmarc.firmaniz.com` adına:

```text
v=DMARC1; p=none; rua=mailto:dmarc@firmaniz.com
```

`p=none` hiçbir maili engellemez, yalnızca rapor ister. Birkaç hafta raporlara bakıp bütün meşru gönderimlerin geçtiğini gördükten sonra `quarantine`, ardından `reject` yapılır. Doğrudan `reject` ile başlarsanız kendi faturalarınızı engelleyebilirsiniz.

DKIM anahtarını kendiniz yazmazsınız, mail sağlayıcınızın paneli üretir. Google en az 1024 bit istiyor, 2048 bit öneriyor.

## En sık yapılan SPF hatası

İki ayrı SPF kaydı eklemek. Önce Google için bir tane, sonra bülten servisi için bir tane daha. İki kayıt olduğunda ikisi de geçersiz sayılır. Doğrusu tek satırda birleştirmek:

```text
v=spf1 include:_spf.google.com include:spf.bultenservisi.com ~all
```

Alan adınız adına mail atan herkesi sayın: mail sağlayıcınız, bülten aracı, fatura programı, siteniz.

## Sitedeki form mailleri neden düşüyor?

Bunu site kuranların çoğu yanlış yapıyor. Ziyaretçi formu dolduruyor, site size bir mail atıyor ve "Kimden" alanına ziyaretçinin Gmail adresini yazıyor. Alıcı taraf bakıyor: mail Gmail'den geldiğini söylüyor ama sizin sunucunuzdan çıkmış. Bu, sahteciliğin tarifi.

Doğrusu, maili kendi alan adınızdan göndermek (`form@firmaniz.com`) ve ziyaretçinin adresini **Yanıtla** (Reply-To) alanına koymak. "Yanıtla" dediğinizde yine ziyaretçiye gidersiniz, mail de spam'e düşmez. Yazılımcınıza bu cümleyi aynen gönderebilirsiniz.

## Google'ın herkesten istedikleri

[Google'ın gönderen kurallarına](https://support.google.com/mail/answer/81126) göre Gmail'e mail atan herkesin en az SPF ya da DKIM'i olmalı, gönderen sunucunun ters DNS kaydı bulunmalı ve bağlantı şifreli (TLS) kurulmalı. Spam şikâyeti oranının %0,10'un altında kalması isteniyor, %0,30'a ulaşmaması gerekiyor.

Günde 5.000'den fazla mail atanlarda liste uzuyor: SPF ve DKIM birlikte, üzerine DMARC ve tanıtım maillerinde tek tıkla abonelikten çıkma.

## Ayarlar doğru ama hâlâ spam

- **Alan adı yeni.** İlk haftalarda az sayıda, tanıdığınız kişilere yazın. Yeni bir adresten bir günde yüzlerce mail atmak itibarı baştan bozar.
- **Paylaşımlı hosting.** Aynı sunucudaki başka bir site spam atıyorsa sizin mailleriniz de etkilenir. Maili hostingden ayırıp ayrı bir mail hizmetine taşımak bunu çözer.
- **Site ele geçirilmiş olabilir.** Sizden habersiz mail gidiyorsa bir neden arayın. WordPress kullanıyorsanız [hacklenme belirtilerine](/blog/wordpress-hacklendi-mi/) bakın.
- **Alıcılar "spam" diyor.** İzin almadan gönderilen tanıtım mailinde ayarların hiçbiri sizi kurtarmaz. Türkiye'de ticari ileti için zaten önceden onay gerekiyor.

Müşteriden maili spam klasöründen çıkarıp "spam değil" demesini isteyin. O kişi için işe yarar, diğerleri için ayarları düzeltmeniz gerekir.

## Ne kadar sürede düzelir?

DNS kayıtları çoğunlukla birkaç saat içinde yayılır, bazen bir günü bulur. Sonra baştaki testi tekrarlayın. Üç satır da PASS olduğunda teknik kısım bitmiştir; bozulmuş itibarın düzelmesi ise haftalar alabilir.

Yaptığımız sitelerde form maillerini baştan bu şekilde kuruyoruz. Mevcut sitenizde bu sorun varsa [web tasarım](/hizmetler/web-tasarim/) sayfasından alan adınızı yazmanız, nereye bakılacağını söylememiz için yeterli.
