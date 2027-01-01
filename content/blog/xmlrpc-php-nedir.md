---
title: "xmlrpc.php Nedir? WordPress'te Kapatmalı mısınız?"
description: "xmlrpc.php nedir, neden saldırı alıyor, kapatırsanız ne bozulur? Jetpack kullananlar için istisnalar, Apache ve Nginx için hazır kod."
date: "2027-01-03"
keyword: "xmlrpc php nedir"
category: "gelistiriciler-icin"
tags: ["wordpress", "xmlrpc", "web sitesi güvenliği"]
cover: "/images/blog/xmlrpc-php-nedir.webp"
coverAlt: "xmlrpc.php nedir yazısının kapak görseli"
author: "Yuda"
relatedServices: ["siber-guvenlik", "web-tasarim"]
---

Erişim kayıtlarınıza baktınız ve `POST /xmlrpc.php` satırının yüzlerce kez tekrarlandığını gördünüz. Siteniz özel olarak hedef alınmış değil. Botlar internetteki bütün WordPress sitelerinde bu dosyayı dener.

`xmlrpc.php`, WordPress'i dışarıdan yönetmek için yazılmış eski bir kapı. Telefon uygulamasından yazı göndermek ya da başka bir servisin sitenize bağlanması için kullanılıyordu. Bugün bu işlerin çoğunu REST API yapıyor, ama dosya hâlâ her WordPress kurulumuyla birlikte geliyor.

## Kapatayım mı?

Jetpack kullanmıyorsanız ve siteye dışarıdan bağlanan bir uygulamanız yoksa kapatın. Çoğu kurumsal site bu durumda.

Jetpack kullanıyorsanız tamamen kapatmayın; eklenti WordPress.com ile bu dosya üzerinden konuşuyor. Sizin için doğru yol aşağıda, "Jetpack varsa" bölümünde.

Emin değilseniz bir saatliğine kapatıp siteyi kullanın. Bir şey bozulursa geri açmak bir satır silmek kadar kolay.

## Botlar burada ne arıyor?

**Parola.** Giriş sayfanıza deneme sınırı koymuş olabilirsiniz. Bu dosya ayrı bir giriş noktası ve bazı güvenlik eklentileri burayı saymaz. Eskiden tek istekte yüzlerce parola denemek de mümkündü. Yeni WordPress sürümleri bunu zorlaştırdı, ama denemeler durmadı.

**Başkasına saldırmak.** Pingback özelliği, sitenizin başka bir adrese istek göndermesini sağlar. Saldırgan binlerce WordPress sitesine "şu adrese haber ver" derse hepsi birden o adrese yüklenir. Siteniz kurban değil, araç olur.

Üçüncü bir etki de yavaşlık. Her istek PHP çalıştırır. Küçük bir hosting paketinde sürekli gelen istekler siteyi gözle görülür biçimde ağırlaştırabilir.

## Açık mı, nasıl anlarım?

Tarayıcıda `siteniz.com/xmlrpc.php` adresini açın. Şu yazıyı görüyorsanız açık:

```text
XML-RPC server accepts POST requests only.
```

403 ya da 404 geliyorsa zaten kapatılmış. Bazı hosting firmaları bunu sunucu tarafında kendisi yapıyor.

## Kapatmanın doğru yolu

Sunucu seviyesinde kapatmak en iyisi, çünkü istek WordPress'e hiç ulaşmaz ve işlemci harcamaz.

Apache kullanıyorsanız `.htaccess` dosyasına:

```apache
<Files "xmlrpc.php">
  Require all denied
</Files>
```

Nginx'te site ayarına:

```nginx
location = /xmlrpc.php {
  deny all;
}
```

Değişiklikten önce dosyanın kopyasını alın. `.htaccess` içindeki tek bir yazım hatası bütün siteyi 500 hatasına düşürür.

İnternette sık önerilen bir de şu satır var:

```php
add_filter( 'xmlrpc_enabled', '__return_false' );
```

Bu, yalnızca giriş gerektiren işlemleri kapatır. Pingback açık kalır ve her istek yine WordPress'i çalıştırır. Sunucuya erişiminiz yoksa hiç yoktan iyidir, ama "kapattım" saymayın.

Dosyayı silmek de çözüm değil. İlk WordPress güncellemesinde geri gelir.

## Jetpack varsa

İki seçeneğiniz var. Jetpack'in kendi belgelerinde yayımladığı IP adreslerine izin verip geri kalan herkesi engelleyebilirsiniz. Listeyi ara sıra kontrol etmek gerekir, değişebiliyor.

Ya da dosyayı açık bırakıp yalnızca pingback'i kapatırsınız. Temanızın `functions.php` dosyasına ya da küçük bir eklentiye:

```php
add_filter( 'xmlrpc_methods', function ( $methods ) {
  unset( $methods['pingback.ping'] );
  unset( $methods['pingback.extensions.getPingbacks'] );
  return $methods;
} );
```

Yanında güçlü parola ve iki aşamalı doğrulama olsun. Jetpack'in parola deneme koruması da bu dosyayı kapsıyor, açık olduğundan emin olun.

Cloudflare arkasındaysanız `/xmlrpc.php` için bir güvenlik kuralı yazmak da iş görür. İstek sunucunuza gelmeden durur.

## Kapattım, kayıtlarda hâlâ görünüyor

Görünmeye devam edecek. Botlar denemekten vazgeçmez, sadece artık 403 cevabı alırlar. Kayıtta aynı satırın yanında `403` yazıyorsa işlem tamamdır.

Kapatmadan önce gelen isteklerin bir kısmı `200` dönmüşse panik yapmayın; bu dosya yanlış parolaya da 200 cevabı verir. Yine de Kullanıcılar listesine bir göz atın. Tanımadığınız bir yönetici görürseniz [WordPress hacklendiyse yapılacaklar](/blog/wordpress-hacklendi-mi/) listesine geçin.

Bu tek dosya sitenizi güvenli yapmaz. Güncellenmeyen bir eklenti bundan çok daha büyük bir kapı. Sitenin tamamına bakılmasını isterseniz [siber güvenlik](/hizmetler/siber-guvenlik/) sayfamızdan yazabilirsiniz.
