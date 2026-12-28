---
title: "Bug Bounty Nedir, Güvenilir mi? Gerçek Örneklerle"
description: "Bug bounty nedir, güvenilir mi, nasıl başlanır? Philips ve chess.com'a raporladığımız gerçek güvenlik açıkları üzerinden sade bir anlatım."
date: "2026-11-23"
updated: "2026-12-28"
keyword: "bug bounty nedir"
category: "gelistiriciler-icin"
tags: ["bug bounty", "siber güvenlik", "xss"]
cover: "/images/blog/bug-bounty-nedir.webp"
coverAlt: "Bug bounty nedir yazısı kapak görseli"
author: "Yuda"
relatedServices: ["siber-guvenlik"]
---

**Bug bounty**, bir şirketin "sistemimizde açık bulup bize bildirirsen ödül veririz" demesidir. Bounty İngilizcede ödül anlamına gelir. Neyin test edilebileceği, neyin yasak olduğu ve bulgunun nasıl bildirileceği baştan yazılıdır.

Biz bu işin iki tarafını da gördük. Philips'e bildirdiğimiz açıklar kabul edildi ve şirketin [Hall of Honors](https://www.philips.com/a-w/security/coordinated-vulnerability-disclosure/hall-of-honors.html) listesine girdik. chess.com'da ise kalıcı bir XSS açığı bulduk. Bu yazının geri kalanı büyük ölçüde o iki işten çıkardıklarımız.

## Her program para ödemez

Philips örneğinde para ödülü yoktu. Bu türe **VDP** (açık bildirim politikası) deniyor: şirket bildirimi kabul ediyor, inceliyor, karşılığında adınızı listeye yazıyor.

| | Bug bounty | VDP |
|---|---|---|
| Karşılığı | Önem derecesine göre para | Çoğunlukla teşekkür listesi |
| Nerede | HackerOne, Bugcrowd, Intigriti, YesWeHack | Genellikle şirketin kendi sayfası |
| Kapsam | Tek tek sayılmış adresler | Çoğu zaman daha geniş |

Yeni başlayan biri için VDP'ler aslında iyi bir kapı. Para yok, ama rekabet de daha az ve özgeçmişe yazabileceğiniz gerçek bir kayıt kalıyor.

## Bug bounty güvenilir mi?

Bilinen platformlardaki ve şirketlerin kendi sitelerindeki programlar gerçek. Ancak "açık bulursam para kesin" diye düşünmeyin. Aynı açığı sizden iki gün önce biri bildirmişse ödül onundur.

Şüphelenmeniz gereken durum, sizden para istenmesi. Kayıt ücreti, sertifika ücreti, "ön doğrulama bedeli" gibi bir şey duyarsanız çıkın. Gerçek program araştırmacıdan para almaz.

Şirketin sizi dava edip etmeyeceğini merak ediyorsanız program metninde "safe harbor" bölümünü arayın. Kurallara uyan araştırmacıya karşı yasal yola gidilmeyeceğini orada yazarlar. Kapsam dışına çıktığınız anda o güvence biter.

## Süreç nasıl işliyor?

Önce kapsam okunur, hem de iki kere. Hangi alan adları dahil, otomatik tarama serbest mi, sosyal mühendislik yasak mı? Acemi raporların önemli bir kısmı, kapsamda olmayan bir adresle ilgili olduğu için kapanır.

Sonra keşif gelir. Uygulama ne yapıyor, kullanıcıdan nerede veri alıyor, hangi alt alan adları ayakta? Test bu haritanın üzerinde ilerler ve başka kullanıcıların verisine dokunmadan yapılır.

Açık bulunduğunda rapor yazılır: adım adım nasıl tekrarlanacağı, ne işe yaradığı, ekran görüntüsü ya da video. Şirket doğrular, genellikle **CVSS** puanıyla önem derecesi verir ve kapatır. Kapanana kadar kimseye anlatmazsınız.

Rapor üç kelimeyle geri dönebilir. *Duplicate*: başkası bildirmiş. *N/A*: açık değil ya da kapsam dışı. *Informative*: haklısın ama ödüllük değil. İlk raporların çoğu böyle biter. Bırakmayanlar kalır.

## Philips'te ne öğrendik?

Açıklar ana sitede değildi. Bazı alt alan adlarındaydı.

Büyük kurumlarda ana sayfayı bir ekip gözü gibi korur. Üç yıl önceki kampanya için açılan alt alan adını ise kimse hatırlamaz; hâlâ ayaktadır ve güncellenmez. Kendi işletmeniz için buradan çıkacak ders şu: yayında olan bütün adreslerinizin listesini yapın. Listede olmayanı koruyamazsınız.

## chess.com bug bounty bulgumuz

Buradaki açık **stored XSS** türündeydi. Yani yazdığımız kod sunucuda saklanıyor, o içeriği açan herkesin tarayıcısında çalışıyordu. Bunun üzerinden hesaplara erişilebildiğini gösterdik ve süreci [videoya aldık](https://www.youtube.com/watch?v=ikSVujJ8fp0).

Bu bulgudan aklımızda kalan, açığın kendisinden çok anlatımı oldu. Bir güvenlik ekibi günde onlarca rapor okur. Tekrarlayamadığı raporu kapatır. Kısa yazmak, adımları numaralamak ve videoyla göstermek, açığı bulmak kadar iş.

## Başlamak isteyene

Araçlardan başlamayın. Önce HTTP'nin, çerezlerin ve oturumun nasıl çalıştığını öğrenin; tarayıcının geliştirici penceresi ilk aylarda yeterli. Ardından OWASP Top 10 listesindeki açıkları bilerek açık bırakılmış eğitim uygulamalarında deneyin.

Gerçek bir sitede izinsiz deneme yapmayın. "Zarar vermedim, haber verdim" demek sizi kurtarmayabilir: Türk Ceza Kanunu'nun 243. maddesi sisteme izinsiz girmeyi, 244. maddesi sistemi bozmayı ve engellemeyi suç sayıyor.

Bir de not tutun. Hangi adrese neyi gönderdiğinizi yazın. Altı ay sonra benzer bir sistemle karşılaştığınızda en çok o deftere bakacaksınız.

## Şirketler için: önce bir adres bırakın

Bug bounty programı açmak çoğu işletme için erken bir adım. Ama biri sitenizde açık bulursa size nasıl ulaşacak? Bunun standart yolu `/.well-known/security.txt` adresine konan küçük bir metin dosyası. Bizimki [burada](https://yuda.dev/.well-known/security.txt); üç satırlık bir şey, on dakikada hazırlanıyor.

Açıkları başkasının bulmasını beklemek istemiyorsanız sıradaki adım [sızma testi](/hizmetler/siber-guvenlik/). Orada da aynı gözle bakıyoruz, yalnız bu kez sizin izninizle ve sizin takviminizle.
