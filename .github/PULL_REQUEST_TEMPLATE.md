## Değişiklik Özeti

<!-- Bu Pull Request ile ne eklendiğini veya düzeltildiğini kısaca açıklayın. -->

## Katkı Türü

- [ ] Yeni makale ekleme (`content/articles/`)
- [ ] Mevcut makale / yazar / etkinlik güncellemesi
- [ ] Arayüz veya özellik geliştirme (`src/`)
- [ ] Hata düzeltme / dokümantasyon

## İlgili Issue

<!-- Varsa ilişkili Issue numarasını yazın: Örn. Kapatır #12 -->

---

## Kontrol Listesi

### İçerik ve Akademik Kalite (Makale PR'ları İçin)
- [ ] **Dosya Adlandırma ve Şema:** Dosya adı `YYYY-MM-DD-kisa-baslik.mdx` biçiminde ve tüm zorunlu frontmatter alanları (`title`, `authors`, `date`, `campus`, `category`, `articleType`, `summary`, `coverImage`, `coverAlt`, `draft`) eksiksiz.
- [ ] **Yazar Profili:** `authors` alanındaki her kimlik için `content/authors/<id>.json` dosyası mevcut.
- [ ] **Görsel Optimizasyonu:** Kapak görseli ve `<Figure>` görselleri `public/images/articles/` altında yer alıyor, tercihen `.webp` biçiminde ve boyutu optimize edilmiş (ideal olarak `<= 500 KB`), açıklayıcı `coverAlt` / `alt` metni ve kaynak atfı eklenmiş.
- [ ] **Bilimsel Kaynakça Kontrolü:** İddialar hakemli bilimsel kaynaklarla desteklenmiş, kaynakça listesi (`references`) güncel ve tutarlı (DOI / yazar / yıl bilgileri eksiksiz).
- [ ] **Türkçe İmla ve Terminoloji:** Yazı Türkçe yazım kurallarına, noktalama işaretlerine ve nörobilim terminolojisi tutarlılığına göre gözden geçirildi.

### Teknik Doğrulama (Tüm PR'lar İçin)
- [ ] `npm run validate` komutu yerelde hatasız tamamlandı.
- [ ] `npm run check` (`astro check`) komutu tip/şema hatası vermedi.
- [ ] `npm run build` komutu üretim derlemesini başarıyla tamamladı.
