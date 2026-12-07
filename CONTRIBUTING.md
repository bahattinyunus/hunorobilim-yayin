# Katkıda Bulunma Rehberi (`hunorobilim-yayin`)

Hacettepe Üniversitesi Nörobilim Topluluğu (**HÜNÖR**) açık erişimli yayın platformuna hem **bilimsel içerik/makale** hem de **yazılım/arayüz** katkılarınız için teşekkür ederiz. Bu rehber, hatasız ve hızlı bir katkı süreci izlemeniz için hazırlanmıştır.

---

## 1. Yazarlar İçin Makale Ekleme Rehberi

### Dosya Adlandırma Kuralı
Tüm makaleler `content/articles/` dizinine `.mdx` uzantısı ile eklenir. Dosya adları yalnızca küçük ASCII harfler (`a-z`), rakamlar (`0-9`) ve tire (`-`) içermelidir:

- **Doğru:** `2026-12-07-hipokampal-bellek-konsolidasyonu.mdx`
- **Yanlış:** `Hipokampal Bellek (Son).docx` veya `2026-12-07-hipokampal_bellek.mdx`

### Yazar Profili Oluşturma
Makalenizin `authors` listesinde kullanacağınız her yazar kimliği için `content/authors/<yazar-id>.json` dosyası bulunmalıdır:

```json
{
  "name": "Ad Soyad",
  "role": "Yazar",
  "department": "Tıp Fakültesi / Bilgisayar Mühendisliği",
  "grade": "3. Sınıf",
  "campus": "Sıhhiye",
  "bio": "Kısa akademik biyografi ve ilgi alanları.",
  "interests": ["Bellek", "Uyku Nörobiyolojisi"],
  "editorialBoard": false
}
```

> **Not:** `campus` alanı `"Beytepe"`, `"Sıhhiye"` veya `"Ortak"` değerlerinden biri olmalıdır.

### Frontmatter Şablonu
Her `.mdx` dosyasının en başında aşağıdaki YAML üst verileri yer almalıdır:

```yaml
---
title: "Hipokampal Bellek Konsolidasyonu ve Uyku İğciklerinin Rolü"
subtitle: "Yavaş dalga uykusu sırasında sinaptik yeniden ölçeklendirme mekanizmaları"
authors:
  - "ad-soyad"
date: "2026-12-07"
updatedDate: "2026-12-07"
campus: "Sıhhiye" # "Beytepe" | "Sıhhiye" | "Ortak"
category: "Bilişsel Nörobilim"
articleType: "Literatür Derlemesi"
tags:
  - "bellek"
  - "hipokampus"
summary: "Bu derlemede, NREM uykusu sırasında gözlenen uyku iğcikleri ve keskin dalga-dalgalanma komplekslerinin uzun süreli bellek depolamasındaki işlevi incelenmektedir."
coverImage: "/images/articles/hipokampal-bellek-kapak.webp"
coverAlt: "Hipokampus ve neokorteks arasındaki bellek aktarımını gösteren şematik diyagram"
references:
  - "Diekelmann, S., & Born, J. (2010). The memory function of sleep. Nature Reviews Neuroscience, 11(2), 114-126."
featured: false
draft: false
---
```

**İzin Verilen Resmi Kategoriler (`category`):**
- `Bilişsel Nörobilim`
- `Hesaplamalı Nörobilim ve Yapay Zeka`
- `Klinik Nöroloji ve Psikiyatri`
- `Hücresel ve Moleküler Nörobiyoloji`
- `Nöroetik ve Nörofelsefe`

**İzin Verilen Resmi İçerik Türleri (`articleType`):**
- `Literatür Derlemesi`
- `Makale Analizi`
- `Popüler Bilim Yazısı`
- `Etkinlik / Okuma Grubu Özeti`

### KaTeX ile Matematiksel Gösterimler
Platform `remark-math` ve `rehype-katex` destekler:

- **Satır içi formül:** `$V_m = E_K + \frac{RT}{F} \ln\left(\frac{[K^+]_o}{[K^+]_i}\right)$`
- **Blok formül:**

```latex
$$
C_m \frac{dV}{dt} = -g_{Na} m^3 h (V - E_{Na}) - g_K n^4 (V - E_K) - g_L (V - E_L) + I_{ext}
$$
```

### `<Callout>` ve `<Figure>` Bileşenleri
MDX dosyalarınızda frontmatter bloğunun hemen ardından bileşenleri içe aktararak öne çıkan notlar ve bilimsel şekiller kullanabilirsiniz (görseller `public/images/articles/` dizinine kaydedilmeli ve `src` yolu `/` ile başlamalıdır):

```mdx
import Callout from '../../src/components/article/Callout.astro';
import Figure from '../../src/components/article/Figure.astro';

<Callout type="info" title="Klinik Not">
  Uyku iğcikleri (11–16 Hz), talamokortikal döngülerde üretilir ve bellek pekiştirmesiyle doğrudan ilişkilidir.
</Callout>

<Figure
  src="/images/articles/hipokampal-bellek-sekil-1.webp"
  alt="Talamokortikal uyku iğciği ve hipokampal keskin dalga senkronizasyonu"
  caption="Şekil 1: Yavaş dalga uykusu sırasında hipokampus-neokorteks diyaloğu."
  credit="HÜNÖR Yayın Kurulu"
/>
```

> **Görsel Optimizasyonu:** Görselleri mümkünse `.webp` formatında ve **500 KB** altında tutun; dış kaynaklı şekiller için mutlaka kaynak atfı ve lisans bilgisi ekleyin.

---

## 2. Geliştiriciler İçin Yerel Doğrulama

Pull Request açmadan önce aşağıdaki komutları yerelde çalıştırın:

```bash
# 1. Makale, yazar, etkinlik şemalarını ve görsel yollarını doğrular
npm run validate

# 2. Astro TypeScript ve içerik şeması kontrolünü yapar
npm run check

# 3. Üretim derlemesini test eder
npm run build
```

---

## 3. Branch ve Pull Request (PR) Akışı

1. Depoyu sağ üstten **Fork** edin ve yerel bilgisayarınıza klonlayın:
   ```bash
   git clone https://github.com/<kullanici-adiniz>/hunorobilim-yayin.git
   cd hunorobilim-yayin
   npm install
   ```
2. Çalışma türünüze uygun bir dal (branch) oluşturun:
   - Yeni makale için: `git checkout -b makale/makale-kisa-adi`
   - Yeni özellik için: `git checkout -b ozellik/ozellik-adi`
   - Hata düzeltme için: `git checkout -b duzeltme/hata-adi`
3. Değişikliklerinizi anlamlı commit mesajlarıyla kaydedin:
   ```bash
   git commit -m "makale: hipokampal bellek konsolidasyonu yazısı eklendi"
   ```
4. Dalınızı kendi deponuza gönderin (`git push origin makale/makale-kisa-adi`) ve ana depoya yönelik bir **Pull Request** açarak şablondaki kontrol listesini işaretleyin.
5. CI doğrulamasının (`validate`, `check`, `build`) yeşil geçtiğini doğrulayın; ardından Yayın ve İçerik Komisyonu bilimsel ve dilsel incelemeyi tamamlayacaktır.
