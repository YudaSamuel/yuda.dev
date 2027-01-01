---
title: "IDOR Zafiyeti Nedir? Örnek Kod ve Çözümü"
description: "IDOR zafiyeti nedir, adresteki numarayı değiştirince neden başkasının verisi açılır? Hatalı ve düzeltilmiş kod örneğiyle kısa anlatım."
date: "2027-01-09"
keyword: "idor zafiyeti nedir"
category: "gelistiriciler-icin"
tags: ["idor", "siber güvenlik", "api"]
cover: "/images/blog/idor-zafiyeti-nedir.webp"
coverAlt: "IDOR zafiyeti nedir yazısının kapak görseli"
author: "Yuda"
relatedServices: ["siber-guvenlik", "yazilim-gelistirme"]
---

Bir siteden alışveriş yaptınız, faturanız şu adreste açıldı: `/fatura/1042`. Sondaki sayıyı 1041 yaptığınızda başkasının faturası geliyorsa o sitede IDOR var.

Açılımı Insecure Direct Object Reference. Sunucu "bu kayıt var mı?" diye bakıyor, "bu kayıt bu kişiye mi ait?" diye sormuyor.

## Kodda nasıl görünür?

Hatalı hali genellikle masum durur:

```js
app.get('/fatura/:id', girisGerekli, async (req, res) => {
  const fatura = await db.fatura.findById(req.params.id)
  res.json(fatura)
})
```

Giriş kontrolü var. Giriş yapmamış biri faturayı göremez. Giriş yapmış herkes ise bütün faturaları görebilir.

Düzeltilmiş hali, kaydın sahibini de sorguya katar:

```js
app.get('/fatura/:id', girisGerekli, async (req, res) => {
  const fatura = await db.fatura.findOne({
    id: req.params.id,
    musteriId: req.kullanici.id,
  })
  if (!fatura) return res.sendStatus(404)
  res.json(fatura)
})
```

`musteriId` değerinin oturumdan geldiğine dikkat edin. İstekten alırsanız (`req.body.musteriId` gibi) saldırgan onu da değiştirir ve başa dönersiniz.

Kayıt bulunamadığında 403 yerine 404 dönmek de bilinçli bir tercih. 403, "böyle bir fatura var ama senin değil" bilgisini sızdırır.

## Yalnızca adres çubuğunda değil

Numara her yerde olabilir: form içindeki gizli alanda, mobil uygulamanın gönderdiği JSON'da, indirme bağlantısındaki dosya adında. En çok gözden kaçan yerler şunlar:

- **Güncelleme ve silme istekleri.** Görüntüleme sayfası kontrol edilmiş, `DELETE /adres/55` unutulmuştur.
- **PDF ve dosya indirmeleri.** Sayfa korunur, dosyanın kendi adresi açıktır.
- **Mobil uygulama API'si.** "Bunu sadece bizim uygulama çağırıyor" düşüncesiyle kontrol konmaz.

OWASP'ın API güvenlik listesinde bu sorun, Broken Object Level Authorization adıyla birinci sırada. Adı değişik, sorun aynı.

## Uzun ve rastgele ID kullansam?

`1042` yerine `9f3c1e7a-...` gibi bir UUID kullanmak tahmin etmeyi zorlaştırır. Sorunu çözmez. O adres bir e-postada, tarayıcı geçmişinde ya da paylaşılan bir ekran görüntüsünde ortaya çıkar ve kontrol hâlâ yoktur. UUID kullanın, ama yetki kontrolünün yerine değil, yanına.

ID'yi şifrelemek ya da base64 ile yazmak da aynı kapıya çıkıyor. Base64 zaten bir saniyede çözülür.

## Her uca tek tek yazmak şart mı?

Elle yazılan kontrol bir gün unutulur. Büyüyen projede kuralı tek yere koymak daha sağlam. Veriye erişen katman, oturumdaki kullanıcıyı almadan çalışmasın:

```js
const fatura = await faturalar.icin(req.kullanici).bul(req.params.id)
```

Böyle yazıldığında kontrolü atlamak için özellikle uğraşmak gerekir. PostgreSQL kullanıyorsanız satır düzeyinde güvenlik (Row Level Security) aynı işi veritabanında yapar.

[OWASP'ın IDOR sayfasında](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html) diğer önlemler ayrıntılı anlatılıyor.

## Kendi sisteminizde nasıl test edersiniz?

İki hesap açın, A ve B. A ile giriş yapıp bir sipariş oluşturun, tarayıcının ağ sekmesinden giden istekleri not edin. Sonra B ile giriş yapın ve aynı istekleri A'nın numaralarıyla gönderin. Görüntüleme, güncelleme, silme ve indirme için ayrı ayrı deneyin. Hiçbirinde A'nın verisi gelmemeli.

Bunu otomatik teste de çevirebilirsiniz. "B kullanıcısı A'nın faturasını isterse 404 döner" testi birkaç satır ve her yayında tekrar çalışır.

Otomatik güvenlik tarayıcıları bu açığı kaçırmaya yatkındır, çünkü dönen cevap teknik olarak kusursuzdur: 200 koduyla, düzgün bir fatura. Yanlış kişiye gittiğini ancak işin mantığını bilen biri fark eder. [Sızma testi ile otomatik tarama arasındaki fark](/blog/sizma-testi-nedir/) en çok burada ortaya çıkıyor.

Denemeyi yalnızca kendi sisteminizde yapın. Başka bir sitede sayıyı değiştirip başkasının verisini görmek, niyetiniz iyi olsa da hukuki sorun çıkarabilir. Kendi uygulamanıza dışarıdan bakılmasını isterseniz [siber güvenlik](/hizmetler/siber-guvenlik/) sayfasından ulaşabilirsiniz. Kullanıcı girdisinden doğan diğer yaygın açığı da [XSS nedir](/blog/xss-nedir/) yazısında bulursunuz.
