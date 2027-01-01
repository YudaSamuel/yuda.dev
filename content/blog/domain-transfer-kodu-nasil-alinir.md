---
title: "Domain Transfer Kodu Nasıl Alınır? (.com ve .tr)"
description: "Domain transfer kodu nasıl alınır, firma vermezse ne yapılır, neden 60 gün beklenir? .com ve .com.tr için adımlar ve sık yapılan hatalar."
date: "2027-01-05"
keyword: "domain transfer kodu nasıl alınır"
category: "isletmeler-icin"
tags: ["domain", "alan adı", "web sitesi"]
cover: "/images/blog/domain-transfer-kodu-nasil-alinir.webp"
coverAlt: "Domain transfer kodu nasıl alınır yazısının kapak görseli"
author: "Yuda"
relatedServices: ["web-tasarim"]
---

Transfer kodunu alan adınızın **şu an kayıtlı olduğu** firmadan alırsınız, taşınacağınız firmadan değil. Panelde alan adının ayarlarına girin, önce transfer kilidini kaldırın, sonra "transfer kodu", "EPP kodu", "Auth kodu" ya da "yetkilendirme kodu" yazan düğmeyi bulun. Dördü de aynı şey.

Kodu yeni firmanın sayfasına yapıştırıp ücreti öderseniz transfer başlar.

## Düğmeyi bulamıyorsanız

Bazı firmalar kodu panelde göstermez, e-postayla yollar. O durumda kod, alan adının **kayıtlı iletişim adresine** gider. Yıllar önce açılmış ve artık girilmeyen bir adres yazıyorsa kod oraya düşer. Önce iletişim bilgilerini kontrol edin.

Ama dikkat: `.com` gibi uzantılarda sahip bilgisini değiştirmek bazı firmalarda 60 günlük bir transfer kilidi başlatabiliyor. Yalnızca e-postayı güncelleyecekseniz bunun kilide yol açıp açmadığını değiştirmeden önce sorun.

## .com, .net, .org için kurallar

Bu uzantıları ICANN düzenliyor. [Transfer politikasına](https://www.icann.org/resources/pages/transfer-policy-2024-02-21-en) göre kodu panelden kendiniz üretemiyorsanız firmanız, istediğiniz günden itibaren **beş gün** içinde size vermek zorunda.

Alan adını yeni aldıysanız ya da kısa süre önce taşıdıysanız 60 gün beklemeniz gerekebilir. ICANN bu süreleri kısaltmayı görüşüyor, o yüzden firmanızın güncel kuralına bakın.

## .com.tr ve .tr için

`.tr` uzantıları TRABİS sistemine bağlı ve benzer işliyor. Kayıt firmalarından [METUnic'in yazdığı adımlar](https://metunic.com.tr/en/tr-registrar-registrar-transfer/) şöyle:

1. Eski firmanın panelinde transfer kilidini kaldırın.
2. Aynı ekranda transfer yetki kodunu görüntüleyin.
3. Yeni firmada "transfer" deyip alan adını ve kodu girin, bir yıllık ücreti ödeyin.

Kayıttan ya da son transferden sonra en az 60 gün geçmiş olmalı. İşlem 5–7 iş günü sürüyor. Ödediğiniz bir yıl, mevcut sürenin üzerine ekleniyor; alan adı zaten beş yıllıksa ek süre verilmiyor.

## Transfer ile sahip değişikliği aynı şey değil

Burada çok kişi yanılıyor. Transfer, alan adını bir firmadan diğerine taşır. Sahibi aynı kalır. Alan adı eski ajansınızın **adına** kayıtlıysa transfer kodu bu sorunu tek başına çözmez, önce sahibin değişmesi gerekir.

`.com` için bunu mevcut sahip panelden onaylayarak yapar. `.tr` tarafında daha sıkı: METUnic'in sayfasına göre sahip değişikliği belgeli alan adlarında ve marka devri, unvan değişikliği gibi belirli durumlarda yapılabiliyor. Başvurmadan önce kendi kayıt firmanızdan sizin durumunuzun kapsama girip girmediğini öğrenin.

Tasarımcınıza ulaşamıyorsanız izleyeceğiniz sıra [siteyi yarım bırakan tasarımcı](/blog/web-tasarimci-siteyi-yarim-birakti/) yazısında var.

## Firma kodu vermiyorsa

Önce yazılı isteyin, telefonla değil. Talebinizin tarihi kayıtta kalsın. Ödenmemiş bir borç ya da devam eden bir anlaşmazlık olup olmadığını sorun; vermeme sebebini yazmalarını isteyin.

`.com` benzeri uzantılarda beş gün geçtiyse ICANN'e şikâyet edebilirsiniz. `.tr` için adres, alan adlarından sorumlu BTK.

Bir bayiden aldıysanız asıl kayıt firması başka olabilir. WHOIS sorgusundaki "Registrar" satırı gerçek firmayı gösterir; bayi cevap vermiyorsa oraya yazın.

## Siteniz transfer sırasında kapanır mı?

Ad sunucuları (nameserver) değişmediği sürece kapanmaz. Kapanma vakalarının çoğu şundan çıkıyor: DNS kayıtları eski firmada tutuluyor ve transferden sonra eski firma bunları siliyor.

Başlamadan önce DNS ekranının tam bir ekran görüntüsünü alın. Özellikle MX ve TXT kayıtlarını atlamayın, mailleriniz bunlara bağlı. DNS'iniz Cloudflare gibi ayrı bir yerdeyse endişelenecek bir şey yok.

## Başlamadan bakılacak dört şey

- Bitiş tarihine en az iki üç hafta var mı? Son güne kalan transferde alan adı arada düşebilir.
- Transfer kilidi kapalı mı?
- İletişim e-postasına girebiliyor musunuz? Onay maili oraya gelecek.
- DNS kayıtlarının kopyası elinizde mi?

Kodu kimseyle paylaşmayın. Kilidi açık bir alan adı için bu kod, onu başka bir firmaya taşımaya yeter. Transfer bittiğinde yeni firmada kilidi tekrar açmayı da unutmayın.

Alan adını taşırken siteyi de yenilemeyi düşünüyorsanız ikisini aynı hafta yapmayın. Önce alan adı otursun, sonra site. [Web tasarım](/hizmetler/web-tasarim/) işlerinde bu sırayı biz de böyle planlıyoruz ve alan adını her zaman müşterinin üzerine açtırıyoruz.
