@echo off
echo GitHub'a yukleme baslatiyor...
echo.

REM Git repository'sini baslat
git init
echo Git repository baslatildi.
echo.

REM Tum dosyalari ekle
git add .
echo Dosyalar eklendi.
echo.

REM Ilk commit
git commit -m "İlk commit: Robot Combat Mech oyunu - Tüm özellikler eklendi"
echo Commit yapildi.
echo.

REM Remote repository ekle
git remote add origin https://github.com/NeDiyimAr/Robot-Combat-Mech-.git
echo Remote repository eklendi.
echo.

REM Branch'i main olarak ayarla
git branch -M main
echo Branch main olarak ayarlandi.
echo.

REM GitHub'a yukle
echo GitHub'a yukleniyor...
echo Not: Kullanici adi ve sifre istenebilir.
git push -u origin main

echo.
echo Tamamlandi!
echo Eger hata alirsaniz, Git'in yuklu oldugundan emin olun.
pause

