---
title: "Web Sitesinin Kaynak Kodu Kime Ait?"
description: "Para ödediğiniz web sitesinin kaynak kodu kime ait? Kullanım hakkı ile mülkiyet farkı, sözleşmeye yazılacaklar ve kodu teslim alma listesi."
date: "2026-12-18"
updated: "2026-12-28"
keyword: "web sitesinin kaynak kodu kime ait"
category: "isletmeler-icin"
tags: ["kaynak kod", "web sitesi", "sözleşme"]
cover: "/images/blog/web-sitesi-kaynak-kodu-kime-ait.webp"
coverAlt: "Web sitesinin kaynak kodu kime ait yazısının kapak görseli"
author: "Yuda"
relatedServices: ["yazilim-gelistirme", "web-tasarim"]
---

**Parasını ödemiş olmanız, kodun haklarının kendiliğinden size geçtiği anlamına gelmez.** Kodun hakları kural olarak onu yazana aittir. Bu hakların size geçmesi için yazılı bir sözleşme ve hangi hakların devredildiğinin tek tek yazılması gerekir.

Çoğu işletme bunu yazılımcısını değiştirmek istediği gün öğrenir. Yeni ekip "kodu alabilir miyiz" diye sorar, eski ekip "o bizim" der ve herkes haklı olduğunu düşünür.

## Bir web sitesi tek parça değildir

"Site benim" derken aslında birkaç ayrı şeyden söz edersiniz:

| Parça | Genellikle kimde? | Dikkat edilecek nokta |
|---|---|---|
| **Alan adı** | Kayıtta adı yazan kişide | Ajansın adına kayıtlıysa devrini isteyin |
| **Hosting hesabı** | Hesabı açan kişide | Fatura ve giriş e-postası size ait olmalı |
| **Metin ve fotoğraflar** | Hazırlayanda | Sizin verdikleriniz sizindir; ajansın hazırladıkları için devir yazın |
| **Size özel yazılan kod** | Aksi yazılmadıysa yazanda | Devir ya da geniş kullanım izni gerekir |
| **Hazır tema ve eklentiler** | Üreticisinde | Siz yalnızca kullanım lisansı alırsınız |
| **Açık kaynak altyapı** | Kendi lisansına tabi | WordPress gibi; serbestçe kullanılır, kimse size "satamaz" |

Yani "bütün kodlar bize ait olsun" isteği çoğu projede tam olarak mümkün değildir. Gerçekçi hedef şudur: size özel yazılan kısmın hakları sizde olsun, geri kalanı yasal olarak kullanabilin.

## Kanun ne diyor?

Bilgisayar programları 5846 sayılı Fikir ve Sanat Eserleri Kanunu'nda eser sayılır. Kanunun 52. maddesine göre mali haklarla ilgili sözleşmeler **yazılı** olmalı ve devredilen haklar **ayrı ayrı** gösterilmelidir. Hukuk kaynakları, "bütün haklar devredilmiştir" gibi genel bir cümlenin yeterli sayılmayabileceğini belirtiyor ([örnek değerlendirme](https://www.erdem-erdem.av.tr/bilgi-bankasi/eser-sahibinin-mali-haklarinin-devri)). Kanun metnine [WIPO Lex üzerinden](https://www.wipo.int/wipolex/en/legislation/details/10675) ulaşabilirsiniz.

Yazılımı kendi çalışanınız yaptıysa durum farklıdır. Kanun, çalışanların iş gereği ürettiği eserler için işverene özel bir düzenleme getirir. Dışarıdan bir ajansla veya serbest çalışanla çalışıyorsanız buna güvenmeyin, sözleşme yapın.

## Devir mi, kullanım izni mi?

Hakları devralırsanız kodu değiştirir, başka ekibe verir, isterseniz satarsınız. Genellikle daha pahalıdır ve işinizin kalbindeki bir yazılım için o parayı hak eder.

Beş sayfalık tanıtım sitesinde ise kullanım izni çoğu zaman yeter. Kod geliştiricide kalır, siz kullanırsınız. Yalnız izin metninde şu üç hak açıkça yazmalı:

1. Süresiz kullanma.
2. Değiştirme ve geliştirme.
3. Bu işi **başka bir geliştiriciye** yaptırma.

Üçüncü madde yoksa, memnun kalmasanız bile aynı ekibe bağlı kalabilirsiniz.

## Sözleşmede arayacağınız 7 madde

1. Kaynak kod ne zaman ve hangi biçimde teslim edilecek?
2. Hangi mali haklar devrediliyor? (çoğaltma, değiştirme, yayma, internetten sunma)
3. Geliştirici aynı kod parçalarını başka projelerde kullanabilecek mi?
4. Hangi hazır tema, eklenti ve kütüphaneler kullanılıyor, lisansları kimin adına?
5. Alan adı ve hosting kimin adına açılıyor?
6. Geliştirici alt yüklenici kullanıyorsa onların hakları da size geçiyor mu?
7. Ödeme tamamlanmazsa veya iş yarıda kalırsa ne olacak?

Üçüncü maddeye "evet, kullanacağız" cevabı alırsanız şaşırmayın. Biz de dahil her yazılımcının projeden projeye taşıdığı genel parçalar vardır. Size özel iş mantığı ve veriniz bunun dışında kalsın, yeter.

## Kodu teslim alırken kontrol listesi

"Dosyaları gönderdim" demek teslim için yeterli değildir. Şunları isteyin:

- Kaynak kodun tamamı, mümkünse değişiklik geçmişiyle birlikte bir Git deposu.
- Veritabanı yedeği.
- Kurulum adımlarını anlatan kısa bir belge.
- Kullanılan hazır bileşenlerin ve lisanslarının listesi.
- Harici servisler: ödeme, SMS, harita, e-posta. Hesaplar sizin adınıza olmalı.
- Gizli anahtar ve parolalar, e-postayla değil güvenli bir yolla.

En iyi test şudur: **bu paketi alan başka bir geliştirici siteyi sıfırdan çalıştırabiliyor mu?** Çalıştıramıyorsa teslim eksiktir. Teslimden sonra parolaları değiştirmeyi unutmayın.

## Hazır site paketlerinde durum

Aylık ücretli site kurma servislerinde kod size verilmez. Aboneliği bıraktığınızda site de kapanır. Alan adınızın size ait olduğundan ve metinlerle görselleri dışa aktarabildiğinizden emin olun.

## Sözleşmem yok, şimdi ne yapabilirim?

Geç kalmış sayılmazsınız. Geliştiricinizle aranız iyiyken kısa bir ek sözleşme yapın: hangi sitenin, hangi haklarının size geçtiğini yazın, iki taraf da imzalasın. Aynı gün kodun ve veritabanının yedeğini alın.

Geliştiriciye ulaşamıyorsanız önce erişimleri kurtarmaya odaklanın. Sırayla ne yapacağınızı [web tasarımcı siteyi yarım bıraktı](/blog/web-tasarimci-siteyi-yarim-birakti/) yazımızda anlattık.

## "Sayfa kaynağını görüntüle" deyince çıkan kod o kod mu?

Hayır. Orada yalnızca sayfanın tarayıcıya gönderilen hali görünür. Sitenin sunucuda çalışan kısmı, veritabanı ve yönetim paneli orada yer almaz.

## WordPress kullanıyorsanız

WordPress'in kendisi açık kaynaktır, kimsenin özel malı değildir. Size özel yazılan tema veya eklenti için yukarıdaki kurallar geçerlidir. Satın alınan premium temalarda yalnızca kullanım hakkınız olur.

Bizde kaynak kod ve erişimler müşteride kalıyor; [özel yazılım](/hizmetler/yazilim-gelistirme/) işlerinde bunu teklife de yazıyoruz. Yukarıdakiler genel bilgi, elinizde imzalı bir sözleşme varsa onu bir avukata okutun.
