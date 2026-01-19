# Robot Combat Mech 🎮

2D Sci-Fi robot savaş oyunu. HTML5 Canvas ve JavaScript ile geliştirilmiştir.

## 🚀 Özellikler

- **Giriş/Kayıt Sistemi**: Kullanıcı kayıt ve giriş sistemi
- **Profil Yönetimi**: Profil resmi ve istatistik takibi
- **Karakter Seçimi**: 3 farklı robot karakteri (Standart, Hızlı, Ağır)
- **Harita Seçimi**: 3 farklı harita (Savaş Alanı, Harabeler, Orman)
- **Silah Sistemi**: 3 farklı silah türü (Mermi, Lazer, Füze)
- **Boss Savaşları**: Güçlü boss düşmanlar
- **Seviye Sistemi**: XP ve seviye ilerlemesi
- **Özel Yetenekler**: Kalkan, Hızlı Ateş, Mega Bomba
- **Başarımlar**: Çeşitli başarımlar ve rozetler
- **Liderlik Tablosu**: En yüksek skorlar
- **Oyun Kaydetme**: Oyun durumunu kaydetme ve yükleme
- **Detaylı İstatistikler**: Oyun sonrası detaylı istatistikler

## 🎮 Kontroller

- **A / D** veya **← →**: Hareket
- **W / ↑ / Space**: Zıpla
- **Enter / F**: Ateş Et
- **1 / 2 / 3**: Silah Değiştir
- **Q**: Kalkan | **E**: Hızlı Ateş | **R**: Mega Bomba
- **ESC / P**: Duraklat
- **Fare**: Butonlarla kontrol

## 📦 Kurulum

1. Projeyi klonlayın:
```bash
git clone https://github.com/NeDiyimAr/Robot-Combat-Mech-.git
cd Robot-Combat-Mech-
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

4. Tarayıcınızda `http://localhost:5173` adresini açın.

## 🏗️ Build

Production build için:
```bash
npm run build
```

Build dosyaları `dist` klasörüne oluşturulacaktır.

## 📁 Proje Yapısı

```
├── index.html          # Ana HTML dosyası
├── src/
│   ├── main.js        # Oyun mantığı ve render
│   ├── auth.js        # Kullanıcı yönetimi
│   └── style.css      # Stil dosyası
├── package.json       # Proje bağımlılıkları
└── vite.config.js     # Vite yapılandırması
```

## 🎯 Oyun Özellikleri

### Karakterler
- **Standart Robot**: Dengeli hız ve hasar
- **Hızlı Robot**: Yüksek hız, düşük hasar
- **Ağır Robot**: Düşük hız, yüksek hasar

### Haritalar
- **Savaş Alanı**: Dumanlı, enkaz dolu şehir
- **Harabeler**: Yıkık şehir kalıntıları
- **Orman**: Yeşil, doğal ortam

### Silahlar
- **Mermi**: Hızlı, dengeli hasar
- **Lazer**: Çok hızlı, yüksek hasar
- **Füze**: Yavaş, patlayıcı hasar

## 💾 Oyun Kaydetme

- Oyunu duraklatıp "OYUNU KAYDET" butonuna tıklayarak manuel kayıt yapabilirsiniz
- Oyun otomatik olarak her 30 saniyede bir kaydedilir
- Ana menüden "KAYDEDİLMİŞ OYUNU YÜKLE" ile kaydedilmiş oyunu yükleyebilirsiniz

## 🏆 Başarımlar

Oyun içinde çeşitli başarımlar kazanabilirsiniz:
- İlk öldürme
- Skor hedefleri
- Düşman öldürme sayıları
- Boss öldürme
- Ve daha fazlası...

## 📊 İstatistikler

Her oyun sonunda detaylı istatistikler görüntülenir:
- Final skoru
- Öldürülen düşman sayısı
- Oyun süresi
- Atılan mermi sayısı
- İsabet oranı
- Toplam istatistikler

## 🛠️ Teknolojiler

- **HTML5 Canvas**: 2D grafik render
- **JavaScript (ES6+)**: Oyun mantığı
- **Vite**: Build tool ve dev server
- **LocalStorage**: Veri saklama
- **Web Audio API**: Ses efektleri

## 📝 Lisans

Bu proje açık kaynaklıdır.

## 👤 Geliştirici

NeDiyimAr

## 🙏 Teşekkürler

Oyunu oynadığınız için teşekkürler! Keyifli oyunlar! 🎮
