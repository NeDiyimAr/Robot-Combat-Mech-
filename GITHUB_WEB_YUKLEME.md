# GitHub Web Arayüzünden Manuel Yükleme (En Kolay Yöntem)

Bu yöntem Git veya GitHub Desktop gerektirmez!

## Adım 1: GitHub Repository Sayfasına Gidin
1. Tarayıcınızda şu adrese gidin:
   ```
   https://github.com/NeDiyimAr/Robot-Combat-Mech-
   ```

## Adım 2: Dosya Yükleme Sayfasını Açın
1. Repository sayfasında **"uploading an existing file"** linkine tıklayın
   - Veya direkt şu adrese gidin:
   ```
   https://github.com/NeDiyimAr/Robot-Combat-Mech-/upload
   ```

## Adım 3: Dosyaları Sürükle-Bırak ile Yükleyin

### Yüklenecek Dosyalar (ÖNEMLİ: node_modules hariç!):

**Kök klasörden:**
- ✅ `index.html`
- ✅ `package.json`
- ✅ `package-lock.json`
- ✅ `README.md`
- ✅ `vite.config.js`
- ✅ `.gitignore` (varsa)
- ✅ `GITHUB_DESKTOP_ADIMLAR.md`
- ✅ `GITHUB_UPLOAD.md`
- ✅ `GITHUB_WEB_YUKLEME.md`

**src klasöründen:**
- ✅ `src/auth.js`
- ✅ `src/main.js`
- ✅ `src/style.css`

**UnityRobotGame klasöründen (isteğe bağlı):**
- ✅ `UnityRobotGame/` klasörünün tamamı (eğer Unity projesini de yüklemek istiyorsanız)

### Yüklenmeyecek Dosyalar:
- ❌ `node_modules/` klasörü (çok büyük, gereksiz)
- ❌ `.git/` klasörü (varsa)
- ❌ `dist/` klasörü (build dosyaları)

## Adım 4: Commit Mesajı
1. Sayfanın alt kısmında "Commit changes" bölümüne gidin
2. "Commit message" kısmına şunu yazın:
   ```
   İlk commit: Robot Combat Mech oyunu - Tüm özellikler eklendi
   ```
3. "Commit directly to the main branch" seçeneğini seçili bırakın
4. **"Commit changes"** butonuna tıklayın

## Adım 5: Kontrol Edin
1. Repository sayfasına geri dönün
2. Tüm dosyaların yüklendiğini kontrol edin
3. README.md dosyasının göründüğünü kontrol edin

## Notlar:
- Dosyaları tek tek veya klasörler halinde yükleyebilirsiniz
- Büyük dosyalar için biraz beklemeniz gerekebilir
- node_modules klasörünü ASLA yüklemeyin (çok büyük ve gereksiz)

## Sorun Giderme:

### "File too large" hatası:
- node_modules klasörünü yüklemeyin
- Sadece kaynak dosyaları yükleyin

### Dosyalar görünmüyor:
- Sayfayı yenileyin (F5)
- Commit'in tamamlandığını kontrol edin

### Klasör yapısı bozuk:
- Önce klasörleri oluşturun (src, UnityRobotGame)
- Sonra içlerine dosyaları yükleyin

