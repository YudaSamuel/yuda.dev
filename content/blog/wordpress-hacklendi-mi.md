---
title: "WordPress Siteniz Hacklendi mi? 7 Belirti ve Çözüm"
description: "WordPress sitenizin hacklendiğini gösteren 7 belirti, ilk 24 saatte yapılması gerekenler ve sitenizi tekrar hacklenmekten korumanın yolları."
date: "2026-11-25"
updated: "2026-12-28"
keyword: "wordpress hacklendi"
category: "isletmeler-icin"
tags: ["wordpress", "siber güvenlik", "web sitesi güvenliği"]
cover: "/images/blog/wordpress-hacklendi-mi.webp"
coverAlt: "WordPress siteniz hacklendi mi yazısı kapak görseli"
author: "Yuda"
relatedServices: ["siber-guvenlik", "web-tasarim"]
---

Telefonunuzu alın, Wi-Fi'ı kapatın, Google'da kendi sitenizi aratıp sonuca tıklayın. Başka bir siteye gittiyseniz WordPress siteniz hacklenmiş demektir. Bunu bilgisayarınızdan denediğinizde görmeyebilirsiniz, çünkü yönlendirme kodlarının çoğu giriş yapmış yöneticiyi bilerek atlar. Site sahibi haftalarca hiçbir şey fark etmez, durumu genellikle bir müşteri söyler.

## Bakılacak diğer yerler

Google'a `site:alanadiniz.com` yazın. Japonca ürün sayfaları, ilaç ya da bahis başlıkları çıkıyorsa siteniz başkasının reklam panosu olmuş.

Search Console kullanıyorsanız **Güvenlik sorunları** bölümünü açın. Google bir şey bulduysa orada yazar; arama sonuçlarında sitenizin yanında uyarı da çıkabilir.

WordPress panelinde Kullanıcılar listesine girin. Tanımadığınız bir yönetici var mı? Yoksa da rahatlamayın. Bazı saldırganlar hesabı panelde gizler, kayıt yalnızca veritabanındaki `wp_users` tablosunda görünür.

Dosyalara erişebiliyorsanız `uploads` klasörüne bakın. Orada resim olur, PHP dosyası olmaz. `mu-plugins` klasöründe tanımadığınız bir dosya da kötü haber.

Bir de dolaylı işaretler var: barındırma firmasından gelen "hesabınız spam gönderiyor" uyarısı, durduk yere yavaşlayan site, müşterilerin spam klasörüne düşen e-postalarınız.

## WordPress hacklendiyse ilk gün

İlk tepki genellikle yedeği geri yüklemek oluyor. Yapmayın, en azından hemen değil. Açık yerinde durduğu sürece temizlenen site birkaç gün içinde yeniden düşer.

Sıra şöyle olsun:

1. Barındırma firmanıza haber verin, siteyi bakım moduna alın.
2. Hacklenmiş halin kopyasını alın. Nasıl girildiğini anlamak için lazım olacak.
3. Bütün parolaları değiştirin: WordPress, barındırma paneli, FTP, veritabanı, e-posta.
4. `wp-config.php` içindeki güvenlik anahtarlarını yenileyin. Saldırganınki dahil açık bütün oturumlar kapanır.
5. WordPress çekirdeğini temiz kopyayla yeniden kurun. WP-CLI varsa `wp core verify-checksums` hangi dosyanın değiştirildiğini söyler.
6. `.htaccess`, `mu-plugins`, zamanlanmış görevler ve `uploads` klasörünü elle kontrol edin.
7. Kullanmadığınız eklenti ve temaları silin, kalanları güncelleyin.

Hepsi bittiğinde Search Console'dan inceleme isteyin. Uyarı kendiliğinden kalkmaz.

## Müşteri bilgisi sızdıysa süre işliyor

Sitede sipariş, üyelik ya da form kayıtları varsa bu artık sadece teknik bir sorun değil. Kişisel veriler ele geçirilmişse Kişisel Verileri Koruma Kurulu'na en geç **72 saat** içinde bildirim yapmanız, etkilenen kişilere de haber vermeniz gerekiyor. Sızıp sızmadığından emin değilseniz bunu ilk gün bir avukatla konuşun, üçüncü gün değil.

## Nereden girdiler?

Cevap çoğunlukla barındırma panelindeki erişim kayıtlarında. Şüpheli dosyanın oluşturulduğu saati bulun, sonra kayıtta o dakikalara bakın. Tek bir eklentinin dosyasına peş peşe istek gitmişse kapı orası. Giriş sayfasına binlerce deneme varsa parolanız tahmin edilmiştir.

En sık üç neden: aylardır güncellenmeyen eklenti, zayıf parola ve internetten indirilen "ücretsiz premium" tema. Sonuncusunda saldırgan içeri girmez, siz onu davet edersiniz. Zararlı kod temanın içinde gelir.

## Bir daha olmasın diye

Eklenti sayısını azaltın. Beş yıl önce denenip bırakılmış, kapalı duran eklenti de risk; kapalı olması dosyalarının sunucuda durmadığı anlamına gelmiyor.

Yönetici sayısını da azaltın. Blog yazısı giren çalışanın yönetici olmasına gerek yok, Editör rolü yeter. Kalan yöneticilerde iki aşamalı doğrulamayı açın.

Yedeği sitenin durduğu sunucuda tutmayın. Sunucu giderse yedek de gider. Ve yılda bir kez o yedeği gerçekten geri yüklemeyi deneyin; çalışmadığını ihtiyaç anında öğrenen çok kişi var.

Form veya ödeme alan bir siteniz varsa büyük değişikliklerden sonra güvenlik testi yaptırmak da mantıklı. Neye benzediğini [sızma testi nedir](/blog/sizma-testi-nedir/) yazısında anlattık.

## Kendiniz temizleyebilir misiniz?

Yukarıdaki yedi adımda takılmıyorsanız evet. `.htaccess` dosyasını daha önce hiç açmadıysanız yardım alın; yanlış silinen bir satır siteyi tamamen kapatabilir. Kime yaptırırsanız yaptırın şunu sorun: "Nereden girdiklerini bulacak mısınız?" Cevap "tarayıp temizliyoruz" ise birkaç hafta sonra yine konuşursunuz.

Biz bu işe [siber güvenlik](/hizmetler/siber-guvenlik/) tarafından bakıyoruz: önce kapıyı buluyoruz, sonra temizliyoruz.
