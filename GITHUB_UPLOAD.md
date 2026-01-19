# GitHub'a Yükleme Talimatları

## Yöntem 1: GitHub Desktop (Önerilen - Kolay)

1. **GitHub Desktop'ı İndirin ve Kurun:**
   - https://desktop.github.com/ adresinden GitHub Desktop'ı indirin
   - Kurulumu tamamlayın

2. **GitHub Desktop ile Repository Oluşturun:**
   - GitHub Desktop'ı açın
   - File > New Repository seçin
   - Name: `Robot-Combat-Mech-`
   - Local Path: Projenizin bulunduğu klasörü seçin
   - "Initialize this repository with a README" seçeneğini **KALDIRIN** (zaten README var)
   - Create Repository butonuna tıklayın

3. **Dosyaları Ekleyin:**
   - GitHub Desktop otomatik olarak tüm dosyaları görecektir
   - Sol tarafta değişiklikleri göreceksiniz
   - Summary kısmına "İlk commit" yazın
   - "Commit to main" butonuna tıklayın

4. **GitHub'a Yükleyin:**
   - Publish repository butonuna tıklayın
   - Repository name: `Robot-Combat-Mech-`
   - "Keep this code private" seçeneğini isterseniz işaretleyin
   - Publish butonuna tıklayın

## Yöntem 2: Git Komut Satırı

### Adım 1: Git'i Yükleyin
1. https://git-scm.com/download/win adresinden Git'i indirin
2. Kurulumu tamamlayın (varsayılan ayarlarla devam edebilirsiniz)

### Adım 2: Terminal'de Komutları Çalıştırın

PowerShell veya Command Prompt'u açın ve proje klasörüne gidin:

```bash
cd "C:\Users\HUAWEI\Downloads\makinaların yükselişi 2026"
```

### Adım 3: Git Repository'sini Başlatın

```bash
git init
```

### Adım 4: Dosyaları Ekleyin

```bash
git add .
```

### Adım 5: İlk Commit'i Yapın

```bash
git commit -m "İlk commit: Robot Combat Mech oyunu"
```

### Adım 6: GitHub Repository'sini Remote Olarak Ekleyin

```bash
git remote add origin https://github.com/NeDiyimAr/Robot-Combat-Mech-.git
```

### Adım 7: Ana Branch'i Ayarlayın

```bash
git branch -M main
```

### Adım 8: GitHub'a Yükleyin

```bash
git push -u origin main
```

**Not:** İlk kez push yaparken GitHub kullanıcı adı ve şifreniz istenebilir. Eğer 2FA (iki faktörlü doğrulama) aktifse, Personal Access Token kullanmanız gerekebilir.

## Yöntem 3: GitHub Web Arayüzü (Manuel)

1. GitHub'da repository'yi oluşturun (zaten oluşturulmuş)
2. Tüm dosyaları zip olarak sıkıştırın
3. GitHub repository sayfasında "uploading an existing file" seçeneğini kullanın
4. Dosyaları sürükle-bırak ile yükleyin

## Sorun Giderme

### Git kimlik doğrulama hatası:
- GitHub'da Settings > Developer settings > Personal access tokens
- Yeni token oluşturun
- Token'ı şifre yerine kullanın

### "Repository not found" hatası:
- Repository adının doğru olduğundan emin olun
- GitHub'da repository'nin var olduğunu kontrol edin
- Kullanıcı adınızın doğru olduğunu kontrol edin

## Sonraki Güncellemeler

Projeyi güncelledikten sonra:

```bash
git add .
git commit -m "Güncelleme açıklaması"
git push
```

veya GitHub Desktop'ta:
- Değişiklikleri göreceksiniz
- Commit mesajı yazın
- "Commit to main" ve "Push origin" butonlarına tıklayın

