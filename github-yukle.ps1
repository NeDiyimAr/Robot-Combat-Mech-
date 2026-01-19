# GitHub'a Yükleme Scripti
# PowerShell'de çalıştırın: .\github-yukle.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "GitHub'a Yükleme Başlatılıyor..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Git kontrolü
Write-Host "Git kontrol ediliyor..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "✓ Git bulundu: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git bulunamadı! Lütfen Git'i yükleyin: https://git-scm.com/download/win" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Proje klasörüne git
$projectPath = "C:\Users\HUAWEI\Downloads\makinaların yükselişi 2026"
Write-Host "Proje klasörüne gidiliyor: $projectPath" -ForegroundColor Yellow
Set-Location $projectPath

Write-Host ""

# Git init
Write-Host "Git repository başlatılıyor..." -ForegroundColor Yellow
if (Test-Path .git) {
    Write-Host "✓ Git repository zaten mevcut" -ForegroundColor Green
} else {
    git init
    Write-Host "✓ Git repository başlatıldı" -ForegroundColor Green
}

Write-Host ""

# Dosyaları ekle
Write-Host "Dosyalar ekleniyor..." -ForegroundColor Yellow
git add .
Write-Host "✓ Dosyalar eklendi" -ForegroundColor Green

Write-Host ""

# Commit
Write-Host "Commit yapılıyor..." -ForegroundColor Yellow
$commitMessage = "İlk commit: Robot Combat Mech oyunu"
git commit -m $commitMessage
Write-Host "✓ Commit yapıldı" -ForegroundColor Green

Write-Host ""

# Remote ekle
Write-Host "GitHub repository bağlanıyor..." -ForegroundColor Yellow
$remoteUrl = "https://github.com/NeDiyimAr/Robot-Combat-Mech-.git"

# Eğer remote zaten varsa kaldır
$existingRemote = git remote get-url origin 2>$null
if ($existingRemote) {
    Write-Host "Mevcut remote kaldırılıyor..." -ForegroundColor Yellow
    git remote remove origin
}

git remote add origin $remoteUrl
Write-Host "✓ GitHub repository bağlandı" -ForegroundColor Green

Write-Host ""

# Branch ayarla
Write-Host "Branch ayarlanıyor..." -ForegroundColor Yellow
git branch -M main
Write-Host "✓ Branch 'main' olarak ayarlandı" -ForegroundColor Green

Write-Host ""

# Push
Write-Host "GitHub'a yükleniyor..." -ForegroundColor Yellow
Write-Host "Not: GitHub kullanıcı adı ve şifre/token istenebilir" -ForegroundColor Cyan
Write-Host ""

try {
    git push -u origin main
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "✓ Başarıyla GitHub'a yüklendi!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Repository URL: $remoteUrl" -ForegroundColor Cyan
} catch {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "✗ Yükleme sırasında hata oluştu!" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Olası nedenler:" -ForegroundColor Yellow
    Write-Host "1. GitHub kullanıcı adı/şifre hatası" -ForegroundColor Yellow
    Write-Host "2. Personal Access Token gerekebilir" -ForegroundColor Yellow
    Write-Host "3. Repository zaten mevcut olabilir" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Manuel olarak deneyin:" -ForegroundColor Cyan
    Write-Host "git push -u origin main" -ForegroundColor White
}
