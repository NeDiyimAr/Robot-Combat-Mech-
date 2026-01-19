# GitHub Desktop ile Push Yapma - Adım Adım

## 1. GitHub Desktop'ı İndirin ve Kurun
- https://desktop.github.com/ adresine gidin
- "Download for Windows" butonuna tıklayın
- İndirilen dosyayı çalıştırın ve kurulumu tamamlayın

## 2. GitHub Desktop'ta Giriş Yapın
- GitHub Desktop'ı açın
- GitHub hesabınızla giriş yapın (NeDiyimAr)

## 3. Repository'yi Ekleyin

### Seçenek A: Mevcut Repository'yi Ekle
1. File > Add Local Repository
2. "Choose..." butonuna tıklayın
3. Şu klasörü seçin: `C:\Users\HUAWEI\Downloads\makinaların yükselişi 2026`
4. "Add repository" butonuna tıklayın

### Seçenek B: Yeni Repository Oluştur
1. File > New Repository
2. Name: `Robot-Combat-Mech-`
3. Local Path: `C:\Users\HUAWEI\Downloads\makinaların yükselişi 2026`
4. **"Initialize this repository with a README" seçeneğini KALDIRIN** (zaten README var)
5. "Create repository" butonuna tıklayın

## 4. Dosyaları Commit Edin
1. Sol panelde tüm değişiklikleri göreceksiniz
2. Alt kısımda "Summary" kısmına şunu yazın: `İlk commit: Robot Combat Mech oyunu`
3. "Commit to main" butonuna tıklayın

## 5. GitHub'a Push Yapın

### Eğer Repository Zaten GitHub'da Varsa:
1. "Publish repository" veya "Push origin" butonuna tıklayın
2. Repository name: `Robot-Combat-Mech-`
3. "Keep this code private" seçeneğini isterseniz işaretleyin
4. "Publish repository" veya "Push origin" butonuna tıklayın

### Eğer Repository GitHub'da Yoksa:
1. Repository > Repository Settings
2. "Remote" sekmesine gidin
3. "Primary remote repository" kısmına şunu ekleyin: `https://github.com/NeDiyimAr/Robot-Combat-Mech-.git`
4. "Save" butonuna tıklayın
5. Ana ekranda "Push origin" butonuna tıklayın

## 6. Kontrol Edin
- https://github.com/NeDiyimAr/Robot-Combat-Mech- adresine gidin
- Dosyaların yüklendiğini kontrol edin

## Sorun Giderme

### "Repository not found" hatası:
- GitHub'da repository'nin var olduğundan emin olun
- Repository adının doğru olduğundan emin olun: `Robot-Combat-Mech-`

### "Authentication failed" hatası:
- GitHub Desktop'ta çıkış yapıp tekrar giriş yapın
- GitHub hesabınızın doğru olduğundan emin olun

### Dosyalar görünmüyor:
- Sol panelde "Changes" sekmesine bakın
- Tüm dosyaların seçili olduğundan emin olun
- Commit yaptıktan sonra push yapmayı unutmayın

