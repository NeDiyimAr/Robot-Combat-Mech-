# Unity Projesi Kurulum Rehberi

## Adım 1: Unity Hub Kurulumu

1. **Unity Hub'ı indirin:**
   - https://unity.com/download adresine gidin
   - "Download Unity Hub" butonuna tıklayın
   - İndirilen dosyayı çalıştırın ve kurulumu tamamlayın

2. **Unity Editor'ü kurun:**
   - Unity Hub'ı açın
   - "Installs" sekmesine gidin
   - "Install Editor" butonuna tıklayın
   - **Unity 2022.3 LTS** sürümünü seçin (önerilen)
   - "Add modules" kısmından **"WebGL Build Support"** ve **"Windows Build Support"** seçin
   - Kurulumu başlatın (birkaç GB indirilecek, biraz zaman alabilir)

## Adım 2: Projeyi Açma

1. Unity Hub'da "Projects" sekmesine gidin
2. "Add" butonuna tıklayın
3. `UnityRobotGame` klasörünü seçin
4. Unity projeyi açacak (ilk açılışta biraz zaman alabilir)

## Adım 3: İlk Kurulum

Unity projeyi ilk açtığında:
- Gerekli paketler otomatik indirilecek
- Birkaç dakika bekleyin
- Console'da hata varsa kontrol edin

## Adım 4: Scene Oluşturma

1. **Yeni Scene oluşturun:**
   - File > New Scene
   - "2D" template'ini seçin
   - Scene'i kaydedin: `Assets/Scenes/GameScene.unity`

2. **Robot GameObject oluşturun:**
   - Hierarchy'de sağ tık > Create > 2D Object > Sprite
   - İsmini "Player" yapın
   - Tag'ini "Player" yapın
   - `RobotController.cs` scriptini ekleyin (Add Component)
   - Rigidbody2D ekleyin
   - Collider2D ekleyin (BoxCollider2D)

3. **Düşman GameObject oluşturun:**
   - Hierarchy'de sağ tık > Create > 2D Object > Sprite
   - İsmini "Enemy" yapın
   - Tag'ini "Enemy" yapın
   - `Enemy.cs` scriptini ekleyin
   - Rigidbody2D ekleyin
   - Collider2D ekleyin

4. **Zemin oluşturun:**
   - Hierarchy'de sağ tık > Create > 2D Object > Sprite
   - İsmini "Ground" yapın
   - Tag'ini "Ground" yapın
   - Scale'ini (10, 1, 1) yapın
   - BoxCollider2D ekleyin

5. **Kamera ayarları:**
   - Main Camera'ya `CameraController.cs` ekleyin
   - Target olarak Player'ı seçin

6. **GameManager oluşturun:**
   - Hierarchy'de sağ tık > Create Empty
   - İsmini "GameManager" yapın
   - `GameManager.cs` scriptini ekleyin

## Adım 5: Test Etme

1. **Play butonuna basın** (üstteki ▶️ butonu)
2. Oyun çalışmalı
3. WASD ile hareket edin
4. Space ile zıplayın
5. Mouse ile ateş edin

## Sorun Giderme

### Hata: "Scripts cannot be found"
- Assets > Reimport All yapın
- Unity'yi yeniden başlatın

### Hata: "Missing references"
- Script'lerdeki public değişkenleri Inspector'da manuel olarak atayın

### Oyun çalışmıyor
- Console'u kontrol edin (Window > General > Console)
- Hataları okuyun ve düzeltin

## Sonraki Adımlar

1. Sprite'lar ekleyin (robot, düşman, mermi görselleri)
2. Animasyonlar oluşturun
3. Ses efektleri ekleyin
4. UI tasarımı yapın
5. Seviye tasarımı yapın

## Yardım

Unity öğrenmek için:
- Unity Learn: https://learn.unity.com
- Unity Documentation: https://docs.unity3d.com
- YouTube Unity Tutorials


