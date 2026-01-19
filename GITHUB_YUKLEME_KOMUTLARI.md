# GitHub'a Yükleme Komutları (PowerShell)

## Adım 1: Git Kurulumunu Kontrol Et

```powershell
git --version
```

Eğer "git is not recognized" hatası alırsanız, Git'i yüklemeniz gerekir:
- https://git-scm.com/download/win adresinden indirin
- Veya: `winget install Git.Git` (Windows 10/11)

## Adım 2: Proje Klasörüne Git

```powershell
cd "C:\Users\HUAWEI\Downloads\makinaların yükselişi 2026"
```

## Adım 3: Git Repository'sini Başlat

```powershell
git init
```

## Adım 4: Tüm Dosyaları Ekle

```powershell
git add .
```

## Adım 5: İlk Commit Yap

```powershell
git commit -m "İlk commit: Robot Combat Mech oyunu"
```

## Adım 6: GitHub Repository'sini Bağla

```powershell
git remote add origin https://github.com/NeDiyimAr/Robot-Combat-Mech-.git
```

## Adım 7: Ana Branch'i Ayarla (Eğer gerekirse)

```powershell
git branch -M main
```

## Adım 8: GitHub'a Yükle

```powershell
git push -u origin main
```

---

## Tüm Komutlar Tek Seferde (Kopyala-Yapıştır)

```powershell
# Proje klasörüne git
cd "C:\Users\HUAWEI\Downloads\makinaların yükselişi 2026"

# Git repository başlat
git init

# Tüm dosyaları ekle
git add .

# Commit yap
git commit -m "İlk commit: Robot Combat Mech oyunu"

# GitHub repository'sini bağla
git remote add origin https://github.com/NeDiyimAr/Robot-Combat-Mech-.git

# Branch ayarla
git branch -M main

# GitHub'a yükle
git push -u origin main
```

---

## Sorun Giderme

### Eğer "git is not recognized" hatası alırsanız:

1. Git'i yükleyin: https://git-scm.com/download/win
2. PowerShell'i kapatıp tekrar açın
3. Komutları tekrar deneyin

### Eğer "remote origin already exists" hatası alırsanız:

```powershell
git remote remove origin
git remote add origin https://github.com/NeDiyimAr/Robot-Combat-Mech-.git
```

### Eğer authentication hatası alırsanız:

GitHub'da Personal Access Token kullanmanız gerekebilir:
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. "Generate new token" tıklayın
3. Token'ı kopyalayın
4. Şifre yerine token'ı kullanın

### Eğer "nothing to commit" hatası alırsanız:

Dosyalar zaten commit edilmiş demektir, direkt push yapın:
```powershell
git push -u origin main
```

---

## Sonraki Güncellemeler İçin

Projeyi güncelledikten sonra:

```powershell
git add .
git commit -m "Güncelleme açıklaması"
git push
```
