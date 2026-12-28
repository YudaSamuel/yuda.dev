---
title: "Sitem Google'da Çıkmıyor: 8 Neden ve Çözümü"
description: "Siteniz Google'da çıkmıyorsa önce dizinde olup olmadığına bakın. noindex, robots.txt, yeni site ve içerik kaynaklı 8 nedeni nasıl ayırt edersiniz?"
date: "2027-01-04"
keyword: "sitem google'da çıkmıyor"
category: "isletmeler-icin"
tags: ["seo", "google", "search console"]
cover: "/images/blog/sitem-googleda-cikmiyor.webp"
coverAlt: "Sitem Google'da çıkmıyor yazısının kapak görseli"
author: "Yuda"
relatedServices: ["web-tasarim"]
---

Google'a `site:alanadiniz.com` yazın. Araya boşluk koymadan, kendi adresinizle.

Hiç sonuç yoksa Google sitenizi henüz listesine almamış. Sonuç varsa siteniz listede, ama aradığınız kelimede geride kalıyor. Bu iki sorunun çözümü birbirine hiç benzemiyor; ilkinde teknik bir engel ararsınız, ikincisinde içeriğe bakarsınız. Çoğu kişi bu ayrımı yapmadan aylarca yanlış şeyle uğraşıyor.

## Kesin cevap Search Console'da

`site:` araması kaba bir kontrol. Kesin cevap için [Google Search Console](https://search.google.com/search-console)'a sitenizi ekleyin ve üstteki kutuya sayfanızın tam adresini yapıştırın. Araç size sayfanın dizinde olup olmadığını, değilse nedenini söyler. Ücretsiz. Siteyi size yapan kişi kurmadıysa bugün kurdurun.

## Site hiç yoksa: teknik nedenler

### 1. Site çok yeni

Geçen hafta yayına giren sitenin çıkmaması normal. Google belirli bir süre sözü vermiyor; birkaç gün de sürebilir, birkaç hafta da. Search Console'da adresi denetleyip "Dizine eklenmesini iste" deyin. Her gün tekrar basmanın faydası yok.

### 2. "Arama motorları görmesin" açık kalmış

En can sıkıcı neden bu, çünkü düzeltmesi beş saniye. Siteler yapım aşamasındayken aramalara kapatılır, yayın günü açmak unutulur. WordPress'te Ayarlar, Okuma bölümündeki "Arama motorlarının bu siteyi dizine eklemesini engelle" kutusuna bakın.

Başka bir altyapıda sayfanın kaynağında `noindex` kelimesini aratın. Bu başımıza kendi sitemizde de geldi: eski bir sayfamızı yenisine yönlendirmiştik, ama üzerinde `noindex` kalmıştı. Google'a aynı anda "yeni adrese git" ve "beni unut" demiş oluyorduk. Tek satırı silmek yetti.

### 3. robots.txt kapıyı kapatıyor

`alanadiniz.com/robots.txt` adresini açın. `Disallow: /` yazıyorsa bütün siteyi taramaya kapatmışsınız demektir. Belirli bir klasör için yazılmış olması ise normal.

### 4. Google sayfaya giden yolu bulamıyor

Hiçbir yerden link verilmeyen bir sayfayı Google da ziyaretçi de zor bulur. Yeni sayfanıza menüden veya başka bir yazınızdan bağlantı verin. Site haritanız varsa Search Console'dan gönderin.

### 5. "Keşfedildi" ya da "Tarandı" yazıyor ama eklenmemiş

Search Console'da "Keşfedildi, şu anda dizine eklenmiş değil" görüyorsanız Google adresi biliyor, henüz uğramamış. "Tarandı" yazıyorsa uğramış, okumuş ve listeye almamayı seçmiş. İkincisi genellikle içerikle ilgili: sayfa çok kısa, başka bir sayfanın kopyası ya da kimsenin aramadığı bir şey anlatıyor. Google her sayfayı ekleyeceğine söz vermiyor.

## Site var ama çıkmıyorsa

### 6. Yanlış kelimeye bakıyorsunuz

"Avukat" yazıp kendinizi aramayın. O kelimede yıllardır yayında olan yüzlerce site var. Müşterinizin yazacağı uzun hali deneyin: "Bornova iş davası avukatı" gibi. Search Console'un performans raporunda insanların sizi zaten hangi kelimelerle gördüğü yazıyor. Sekizinci, on ikinci sırada olduğunuz bir kelime bulursanız işe oradan başlayın. O sayfayı iyileştirmek, sıfırdan yeni sayfa açmaktan daha hızlı sonuç verir.

### 7. Aradığınız kelime sitenizde yok

Kulağa tuhaf geliyor ama çok yaygın. Sitede "ağız ve diş sağlığı çözümleri" yazıyor, müşteri "diş taşı temizliği" arıyor. Sayfalarınızda müşterinin kelimesi geçmeli, hem de başlıkta. Hizmetlerin hepsini tek sayfaya sıkıştırdıysanız her birine kendi sayfasını açın.

### 8. Harita sonuçlarıyla karıştırıyorsunuz

"Yakınımdaki kuaför" gibi aramalarda üstte harita çıkar ve oraya web sitesiyle girilmez. Orası için [Google İşletme Profili](/blog/google-isletme-profili-nasil-acilir/) gerekiyor.

## Birden kaybolduysa

Dün çıkıp bugün çıkmıyorsa sıralamayı değil, kazayı düşünün. Son günlerde site yenilendi mi, adresler değişti mi, alan adının süresi mi doldu? Site taşınırken eski adresler yenilerine yönlendirilmezse Google'daki yeriniz bir gecede gider.

Search Console'da "Güvenlik sorunları" ve "Manuel işlemler" bölümlerini de açın. Orada bir uyarı varsa siteniz ele geçirilmiş olabilir; belirtilerini [WordPress hacklendi mi](/blog/wordpress-hacklendi-mi/) yazısında topladık.

## Kendi adınızı aradığınızda çıkıyor mu?

Son bir test. İşletme adınızı ve şehrinizi yazın. Orada bile yoksanız sorun rekabet değil, ilk beş maddeden biridir. Adınızla çıkıyor ama yaptığınız işle çıkmıyorsanız teknik taraf sağlam, sıra içerikte.

"Bir haftada birinci sıra" sözü verenlere para kaptırmayın; o sözü Google'ın kendisi de vermiyor. Site baştan yanlış kurulduysa yamamak yerine düzgün kurmak daha ucuz olabilir. Bunu birlikte değerlendirmek isterseniz [web tasarım](/hizmetler/web-tasarim/) sayfasından adresinizi gönderin.
