---
title: "XSS Nedir? chess.com Açığımız Üzerinden Anlatım"
description: "XSS nedir, stored XSS neden daha tehlikeli, kodda nasıl önlenir? chess.com'a bildirdiğimiz gerçek bir açık üzerinden örneklerle."
date: "2027-01-01"
keyword: "xss nedir"
category: "gelistiriciler-icin"
tags: ["xss", "siber güvenlik", "yazılım"]
cover: "/images/blog/xss-nedir.webp"
coverAlt: "XSS nedir yazısının kapak görseli"
author: "Yuda"
relatedServices: ["siber-guvenlik"]
---

XSS, bir sitenin kullanıcıdan aldığı metni kod gibi çalıştırmasıdır. Siz yorum kutusuna bir cümle yazarsınız, site onu cümle olarak gösterir. Saldırgan aynı kutuya JavaScript yazar ve site onu da "gösterir", yani ziyaretçinin tarayıcısında çalıştırır.

Açılımı Cross-Site Scripting. Yıllardır biliniyor, çözümü belli, hâlâ her yerde. chess.com gibi milyonlarca kullanıcısı olan bir sitede bile bulduk.

## En basit hali

Diyelim ki profil sayfanız kullanıcı adını şöyle basıyor:

```js
element.innerHTML = 'Merhaba ' + kullaniciAdi
```

Adı "Ayşe" olan biri için sorun yok. Peki biri adını şöyle girerse?

```html
<img src="x" onerror="alert(1)">
```

Tarayıcı bunu bir isim değil, bir resim etiketi olarak okur. Resim yüklenemez, `onerror` çalışır, ekranda bir kutu açılır. Zararsız bir kutu, ama orada istediğiniz kod olabilirdi. Güvenlik raporlarında `alert(1)` görmenizin nedeni bu: "burada kod çalıştırabiliyorum" demenin en kısa yolu.

## Stored, reflected, DOM

| Tür | Kod nerede durur? | Kim etkilenir? |
|---|---|---|
| Stored (kalıcı) | Sunucuda, veritabanında | O sayfayı açan herkes |
| Reflected (yansıyan) | Bağlantının içinde | Bağlantıya tıklayan |
| DOM tabanlı | Sayfadaki JavaScript'te | Duruma göre değişir |

Reflected XSS'te saldırganın sizi bir linke tıklatması gerekir. Stored XSS'te buna gerek yok. Kod sitenin içinde bekler, siz her günkü gibi girersiniz.

## chess.com'da ne oldu?

Bulduğumuz açık kalıcı türdendi. Siteye kaydettiğimiz içerik, onu görüntüleyen başka kullanıcının tarayıcısında çalışıyordu. Bunu "kutu açılıyor" seviyesinde bırakmadık; bu yolla hesaplara erişilebildiğini gösterip şirkete bildirdik. Süreci [videoda](https://www.youtube.com/watch?v=ikSVujJ8fp0) izleyebilirsiniz.

Etkiyi göstermek raporun kaderini değiştiriyor. "XSS buldum" diyen rapor sıraya girer. "Bununla başkasının hesabına giriliyor" diyen rapor okunur.

## Saldırgan ne yapabilir?

Kod sizin sitenizde, sizin kullanıcınızın oturumuyla çalıştığı için kullanıcının yapabildiği hemen her şeyi. Onun adına mesaj atmak, e-posta adresini değiştirmek, sayfaya sahte bir giriş formu koymak. Kurban bir yöneticiyse saldırgan da yönetici olmuş gibidir.

İşletme sahibi için çevirisi şu: destek formunuza yazılan tek bir mesaj, onu panelde açan çalışanınızın hesabını ele geçirebilir. Bu yüzden iç panelleri de test etmek gerekiyor. "Orayı sadece biz görüyoruz" cümlesi XSS'e karşı bir savunma değil.

## Nasıl önlenir?

Kural tek cümle: **kullanıcıdan gelen veriyi ekrana basarken, bastığınız yere göre kodlayın.** HTML içine basıyorsanız `<` işareti `&lt;` olur ve tarayıcı onu artık etiket sanmaz. Ama HTML için yapılan kodlama, JavaScript'in veya bir bağlantının içinde sizi korumaz; her yerin kuralı ayrı. [OWASP'ın XSS önleme sayfası](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) hangi yerde ne yapılacağını tek tek yazıyor.

Yukarıdaki örneğin düzeltilmiş hali:

```js
element.textContent = 'Merhaba ' + kullaniciAdi
```

React, Vue ve Angular bunu sizin yerinize yapar. Açıklar da genellikle bu korumanın bilerek kapatıldığı satırlarda çıkar. Projenizde şunları aratın:

- React: `dangerouslySetInnerHTML`
- Vue: `v-html`
- Angular: `bypassSecurityTrust`
- Düz JavaScript: `innerHTML`, `document.write`

Çıkan her sonuç için sorun: buraya gelen veri kullanıcıdan mı geliyor? Cevap evetse ve kullanıcının biçimli metin yazabilmesi gerekiyorsa metni DOMPurify gibi bakımı süren bir temizleyiciden geçirin. Kendi yazdığınız "script kelimesini sil" filtresine güvenmeyin. İlk örneğimizde `script` kelimesi geçmiyordu bile.

## İkinci savunma hattı

Bir gün biri bir yeri kaçıracak. O gün için iki önlem daha var.

Oturum çerezini `HttpOnly` yapın. Sayfadaki JavaScript çerezi okuyamaz, çalıp götüremez. Kod yine çalışır, yalnızca eli zayıflar.

**Content Security Policy** başlığı ekleyin. Tarayıcıya hangi kaynaktan kod çalıştırabileceğini söylersiniz. Doğru yazılması zahmetli, OWASP da onu asıl savunma değil ek katman sayıyor. Yine de `unsafe-inline` içermeyen bir politika, sıradan saldırıların çoğunu boşa düşürür.

## Kendi sitenizde denemek

Kendi sitenizin form alanlarına yukarıdaki `img` satırını yazıp kaydedin, sonra o içeriğin göründüğü bütün sayfaları açın: liste, detay, yönetim paneli, e-posta bildirimi. Kutu açılmıyorsa iyi bir başlangıç. Bir yerde açılıyorsa hemen düzeltin ve o verinin başka nerede basıldığını araştırın.

Bunu yalnızca kendi sitenizde yapın. Başkasının sitesinde izinsiz denemek suç; izinli olduğu yerler için [bug bounty](/blog/bug-bounty-nedir/) programlarına bakın. Kendi sisteminizi dışarıdan bir gözün denemesini isterseniz [sızma testinde](/hizmetler/siber-guvenlik/) ilk baktığımız açıklardan biri bu.
