# Robot Combat Mech - Unity Projesi

## Kurulum

1. **Unity Hub'ı indirin ve kurun:**
   - https://unity.com/download
   - Unity 2022.3 LTS veya daha yeni sürümü önerilir

2. **Projeyi Unity'de açın:**
   - Unity Hub'ı açın
   - "Add" butonuna tıklayın
   - `UnityRobotGame` klasörünü seçin
   - Unity projeyi açacak (ilk açılışta biraz zaman alabilir)

3. **Gerekli paketler:**
   - Proje açıldığında Unity otomatik olarak gerekli paketleri yükleyecek

## Proje Yapısı

```
UnityRobotGame/
├── Assets/
│   └── Scripts/
│       ├── RobotController.cs      # Oyuncu robot kontrolü
│       ├── Enemy.cs                 # Düşman AI
│       ├── Bullet.cs                # Mermi sistemi
│       ├── CameraController.cs      # Kamera takibi
│       └── GameManager.cs          # Oyun yönetimi
├── ProjectSettings/
└── README.md
```

## Özellikler

### Mevcut Özellikler:
- ✅ Robot hareket kontrolü (WASD/Arrow keys)
- ✅ Zıplama (Space)
- ✅ Ateş etme (Mouse Left Click / Fire1)
- ✅ Düşman AI (oyuncuya doğru hareket, ateş etme)
- ✅ Mermi sistemi
- ✅ Kamera takibi
- ✅ Can sistemi
- ✅ Skor sistemi

### Eklenmesi Gerekenler:
- [ ] Sprite'lar ve animasyonlar
- [ ] Ses efektleri
- [ ] Parçacık efektleri (patlamalar)
- [ ] UI tasarımı
- [ ] Seviye tasarımı
- [ ] Güçlendirmeler (power-ups)
- [ ] Boss savaşları

## Kontroller

- **WASD / Arrow Keys:** Hareket
- **Space:** Zıpla
- **Mouse Left Click / Fire1:** Ateş Et

## Sonraki Adımlar

1. Unity Editor'de Scene oluşturun
2. Robot ve Enemy için Sprite'lar ekleyin
3. Animasyonlar oluşturun
4. Ses efektleri ekleyin
5. Seviye tasarımı yapın

## Notlar

- Bu proje HTML5 versiyonundan Unity'ye taşınmıştır
- Tüm scriptler C# ile yazılmıştır
- Unity'nin 2D fizik motorunu kullanır
- Sprite'lar ve görselleri siz ekleyeceksiniz


