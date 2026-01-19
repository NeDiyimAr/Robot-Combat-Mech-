# GitHub'a Yükleme Scripti
Write-Host "GitHub'a yükleme başlatılıyor..." -ForegroundColor Green
Write-Host ""

# Git'in yüklü olup olmadığını kontrol et
try {
    $gitVersion = git --version
    Write-Host "Git bulundu: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "HATA: Git yüklü değil!" -ForegroundColor Red
    Write-Host "Lütfen önce Git'i yükleyin: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Veya GitHub Desktop kullanın: https://desktop.github.com/" -ForegroundColor Yellow
    pause
    exit
}

Write-Host ""

# Git repository'sini başlat
Write-Host "Git repository başlatılıyor..." -ForegroundColor Cyan
git init
Write-Host "✓ Git repository başlatıldı." -ForegroundColor Green
Write-Host ""

# Tüm dosyaları ekle
Write-Host "Dosyalar ekleniyor..." -ForegroundColor Cyan
git add .
Write-Host "✓ Dosyalar eklendi." -ForegroundColor Green
Write-Host ""

# İlk commit
Write-Host "Commit yapılıyor..." -ForegroundColor Cyan
git commit -m "İlk commit: Robot Combat Mech oyunu - Tüm özellikler eklendi"
Write-Host "✓ Commit yapıldı." -ForegroundColor Green
Write-Host ""

# Remote repository ekle (eğer yoksa)
Write-Host "Remote repository kontrol ediliyor..." -ForegroundColor Cyan
$remoteExists = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) {
    git remote add origin https://github.com/NeDiyimAr/Robot-Combat-Mech-.git
    Write-Host "✓ Remote repository eklendi." -ForegroundColor Green
} else {
    Write-Host "✓ Remote repository zaten mevcut." -ForegroundColor Green
}
Write-Host ""

# Branch'i main olarak ayarla
Write-Host "Branch ayarlanıyor..." -ForegroundColor Cyan
git branch -M main
Write-Host "✓ Branch main olarak ayarlandı." -ForegroundColor Green
Write-Host ""

# GitHub'a yükle
Write-Host "GitHub'a yükleniyor..." -ForegroundColor Cyan
Write-Host "Not: Kullanıcı adı ve şifre/token istenebilir." -ForegroundColor Yellow
Write-Host ""
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✓ Başarıyla yüklendi!" -ForegroundColor Green
    Write-Host "Repository: https://github.com/NeDiyimAr/Robot-Combat-Mech-" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "✗ Yükleme sırasında hata oluştu!" -ForegroundColor Red
    Write-Host "Lütfen hata mesajını kontrol edin." -ForegroundColor Yellow
}

Write-Host ""
pause

