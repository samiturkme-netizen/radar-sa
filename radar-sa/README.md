# RADAR.SA — Vercel Kurulum Kılavuzu

Bu paket, Suudi Arabistan ev tekstili trend radarınızı **kendi sunucunuzda** (Vercel) 7/24 çalıştırmanızı sağlar.

## ✅ Önce Hazırlığını Kontrol Et

Bu paketi açmadan önce şunlara sahip olman lazım:

- [ ] Gemini API anahtarı (`AIzaSy...` ile başlıyor) — [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
- [ ] GitHub hesabı — [github.com](https://github.com)
- [ ] Vercel hesabı — [vercel.com](https://vercel.com) (GitHub ile bağlı)
- [ ] Kendi belirlediğin bir şifre (en az 8 karakter, sadece sen bileceksin)

Bu 4'ünden biri eksikse önce onları hallet, sonra devam et.

---

## 📋 Toplam 5 Aşama (Tahmini Süre: 30-45 dakika)

### AŞAMA 1: GitHub'da Yeni Repository Oluştur

1. [github.com/new](https://github.com/new) adresine git
2. **Repository name**: `radar-sa` yaz
3. **Description**: `Suudi Arabistan Ev Tekstili Trend Radarı` (opsiyonel)
4. **Public** seç (Free planda zorunlu — endişelenme, gizli olanlar environment variable olacak)
5. **Add a README file** kutusunu **boş bırak** (üzerine yazacağız)
6. Aşağıdaki **Create repository** butonuna bas

Şimdi boş bir repo'n var.

### AŞAMA 2: Dosyaları GitHub'a Yükle

1. Repository sayfasındasın. Üstteki menüden **"Add file"** → **"Upload files"** seç
2. Bu paketteki **tüm dosyaları ve klasörleri** sürükle-bırak ile pencereye at:
   - `package.json`
   - `next.config.js`
   - `.gitignore`
   - `README.md` (bu dosya)
   - `pages/` klasörü (içindeki tüm dosyalarla)
   - `lib/` klasörü (içindeki dosyayla)

⚠️ **Önemli**: Tarayıcı sınırı sebebiyle klasörleri sürüklediğinde içlerindeki dosyalar düzgün yüklenmeyebilir. Eğer böyle olursa:
   - `pages/` ve `lib/` klasörlerini önce GitHub'da manuel oluştur:
     - "Add file" → "Create new file" → adına `pages/api/ai.js` yaz (slash ile yol)
     - Dosyanın içeriğini buradan kopyala-yapıştır
     - Commit changes

3. Hepsi yüklendiğinde sayfanın altındaki **"Commit changes"** butonuna bas
4. Repo şimdi dosyalarla dolu olmalı

### AŞAMA 3: Vercel'de "Import Project"

1. [vercel.com/new](https://vercel.com/new) adresine git
2. **"Import Git Repository"** bölümünde `radar-sa` repon'u göreceksin → yanındaki **"Import"** butonuna bas
3. **Configure Project** ekranı açılacak:
   - **Project Name**: `radar-sa` (varsayılan kalsın)
   - **Framework Preset**: Next.js (otomatik algılanacak)
   - **Root Directory**: `./` (değiştirme)
   - **Build Command, Output Directory**: dokunma

### AŞAMA 4: Environment Variables Ekle

Aynı ekranda **"Environment Variables"** bölümünü genişlet ve şunları ekle (her biri için "Add" butonuna basacaksın):

| Name | Value |
|------|-------|
| `GEMINI_API_KEY` | Gemini'den aldığın anahtar (`AIzaSy...`) |
| `APP_PASSWORD` | Belirlediğin şifre (örn: `tekstil2026!`) |

⚠️ **Daha sonra ekleyeceğimiz** Vercel KV (veritabanı) için 2 değişken daha ekleyeceksin — şimdilik bunları geç, KV'yi sonra aktif edeceğiz.

Şimdi en aşağıdaki **"Deploy"** butonuna bas.

🕐 **2-3 dakika** bekle. "Building..." yazısı geçecek, sonra "Congratulations!" göreceksin. Bu noktada `radar-sa-xxxx.vercel.app` linkin hazır.

### AŞAMA 5: Vercel KV (Veritabanı) Aktifleştir

Profil ve canlı verileri kalıcı yapmak için Vercel KV gerekli — ücretsiz, ayda 30,000 istek hakkın var.

1. Vercel dashboard → projeyi aç (`radar-sa`)
2. Üst menüden **"Storage"** sekmesine geç
3. **"Create Database"** butonuna bas
4. **KV (Redis-compatible)** seç → **"Continue"**
5. İsim: `radar-sa-kv` yaz → **"Create"**
6. Oluşturulduktan sonra "Connect Project" sayfasında `radar-sa` projesini seç → **"Connect"**
7. Vercel otomatik olarak şu environment variable'ları ekleyecek:
   - `KV_REST_API_URL`
   - `KV_REST_API_TOKEN`
   - `KV_REST_API_READ_ONLY_TOKEN`
   - `KV_URL`
8. Şimdi projenin "Deployments" sekmesine git → en son deployment'ın yanındaki "..." → **"Redeploy"** seç (yeni env'leri uygulasın)

Bu kadar! Şimdi link açıldığında profil ve canlı veriler hep hatırlanacak.

---

## 🎉 Hazır — Linkin: `radar-sa.vercel.app`

Tarayıcına git, **şifre ekranı** seni karşılayacak. Belirlediğin şifreyi gir, içeriye geç.

**Telefondan da açabilirsin** — mobil için optimize edildi.

---

## 🔧 Sonradan Yapılabilecekler

### Link İsmini Değiştir
Vercel → projeye git → **Settings** → **Domains** → `radar-sa.vercel.app` yerine başka isim seç (örn: `senin-firma-radar.vercel.app`)

### Kendi Domain'ini Bağla (örn: radar.firmaadi.com)
1. Vercel → Settings → Domains → domain'i ekle
2. Domain sağlayıcında (GoDaddy, Namecheap vb.) DNS kayıtları güncelle (Vercel sana ne yazacağını söyleyecek)

### Şifreyi Değiştir
Vercel → Settings → Environment Variables → `APP_PASSWORD` → Edit → kaydet → Redeploy

### Claude API'ye Geçmek İstersen (daha kaliteli sonuç için)
1. [console.anthropic.com](https://console.anthropic.com) → API key al, $5-10 yatır
2. Vercel'e `ANTHROPIC_API_KEY` environment variable'ı ekle
3. `pages/api/ai.js` dosyasında Gemini bölümünü Anthropic ile değiştir (yardım istersen söyle)

---

## ❓ Hata Alırsan

- **"GEMINI_API_KEY ayarlanmamış" hatası** → Environment variable'ı eklemeyi unutmuşsun veya redeploy yapmamışsın. Vercel → Settings → Environment Variables'ı kontrol et, redeploy et.
- **"Yetkisiz" hatası** → Cookie kaybolmuş. Login sayfasına git, tekrar gir.
- **"Bağlantı hatası"** → Gemini API anahtarın yanlış veya kotanı doldurmuşsun. AIstudio'ya gir, kontrol et.
- **Sayfa yüklenmiyor** → Vercel deployment loglarını kontrol et: Vercel → projeye git → "Deployments" → son deployment → "View Function Logs"
- **Genel sorun** → Bana hatayı yaz, beraber çözeriz.

---

## 💰 Maliyet

| Kalem | Ücret |
|-------|-------|
| Vercel Hobby Plan | $0 |
| Gemini API (günde 1500 isteğe kadar) | $0 |
| Vercel KV (ayda 30K istek) | $0 |
| **Toplam aylık** | **$0** |

Eğer çok yoğun kullanırsan (günde 500+ AI isteği) Gemini kotasını aşabilirsin. O noktada Claude API'ye geçmek $5-15/ay olur.
