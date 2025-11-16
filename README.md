# TikTok İndirici

TikTok videoları indirmek, trend videoları keşfetmek ve analiz yapmak için kapsamlı React Native uygulaması.

## Özellikler

### 1. 📥 Video İndirme
- TikTok video bağlantısını yapıştırarak kolayca indirme
- Yüksek kaliteli video indirme
- Filigransız video desteği (API'ye bağlı)

### 2. 🔥 Trend Videolar
- Ülkelere göre trend videoları görüntüleme
- 10+ farklı ülke desteği (Türkiye, ABD, İngiltere, vb.)
- Video istatistikleri (beğeni, yorum, paylaşım)

### 3. 📊 Kullanıcı Analizi
- Kullanıcı profil istatistikleri
- Takipçi/takip edilen analizi
- En popüler videolar
- Etkileşim oranı hesaplama
- Son takipçiler listesi

### 4. 💾 Kaydedilen Videolar
- İndirilen videoları klasörlere organize etme
- Klasör oluşturma ve yönetme
- Video silme işlemleri
- Kolay erişim ve düzenleme

### 5. #️⃣ Hashtag Önerisi
- Hashtag arama ve analizi
- Benzer hashtag önerileri
- Hashtag istatistikleri (görüntülenme, gönderi sayısı)
- Trend durumu göstergesi
- Hashtag kopyalama

## Kurulum

### Gereksinimler
- Node.js 16 veya üzeri
- React Native CLI
- Android Studio (Android için)
- Xcode (iOS için)

### Adımlar

1. Bağımlılıkları yükleyin:
```bash
npm install
# veya
yarn install
```

2. iOS için pod'ları yükleyin:
```bash
cd ios && pod install && cd ..
```

3. Android için çalıştırın:
```bash
npm run android
# veya
yarn android
```

4. iOS için çalıştırın:
```bash
npm run ios
# veya
yarn ios
```

## Yapılandırma

### API Ayarları

Uygulama **ücretsiz API'ler** kullanarak çalışmaktadır:

✅ **TikWM API** - Video indirme ve kullanıcı bilgileri (Ücretsiz)
✅ **TikAPI Public** - Trend videolar (Ücretsiz, sınırlı)
✅ **SnapTik** - Fallback video indirme (Ücretsiz)

**Opsiyonel Premium API'ler:**

`src/services/apiConfig.ts` dosyasında premium API anahtarlarınızı ekleyebilirsiniz:

```typescript
export const API_CONFIG = {
  RAPIDAPI_KEY: 'your-rapidapi-key-here',
  TIKAPI_KEY: 'your-tikapi-key-here',
};
```

**API Kaynakları:**
- RapidAPI TikTok: https://rapidapi.com/yi005/api/tiktok-video-no-watermark2
- TikAPI.io: https://tikapi.io
- TikWM: https://www.tikwm.com/api (Ücretsiz, API key gerektirmez)

### Android İzinleri

Uygulama aşağıdaki izinleri gerektirir:
- İnternet erişimi
- Harici depolama yazma/okuma

### iOS İzinleri

Info.plist dosyasında fotoğraf kütüphanesi erişim izni tanımlıdır.

## Mimari

```
src/
├── screens/           # Uygulama ekranları
│   ├── DownloadScreen.tsx
│   ├── TrendingScreen.tsx
│   ├── AnalyticsScreen.tsx
│   ├── SavedScreen.tsx
│   └── HashtagScreen.tsx
├── services/         # API ve depolama servisleri
│   ├── tiktokService.ts
│   └── storageService.ts
└── components/       # Yeniden kullanılabilir bileşenler
```

## Özellik Detayları

### Video İndirme
- Clipboard'dan otomatik yapıştırma desteği
- İndirme ilerleme göstergesi
- İndirilen dosyaları otomatik kaydetme

### Trend Videolar
- Yatay kaydırmalı ülke seçici
- Video küçük resim önizlemesi
- Tıklanabilir video kartları

### Kullanıcı Analizi
- Kullanıcı adı arama
- Detaylı profil istatistikleri
- Görsel etkileşim grafikleri
- Son aktiviteler listesi

### Klasör Yönetimi
- Sürükle-bırak klasör organizasyonu (gelecekte)
- Çoklu klasör desteği
- Video filtreleme

### Hashtag Analizi
- Gerçek zamanlı hashtag araması
- İlgili hashtag önerileri
- Trend hashtag göstergeleri
- Kolay kopyalama fonksiyonu

## Yayınlama

### Android (Google Play Store)

1. Keystore oluşturun:
```bash
keytool -genkeypair -v -storetype PKCS12 -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

2. `android/gradle.properties` dosyasına keystore bilgilerini ekleyin

3. Release build oluşturun:
```bash
cd android && ./gradlew assembleRelease
```

### iOS (App Store)

1. Xcode'da projeyi açın
2. Signing & Capabilities'i yapılandırın
3. Archive oluşturun
4. App Store Connect'e yükleyin

## Geliştirme Notları

- API endpoint'leri mock data ile çalışmaktadır
- Gerçek TikTok API entegrasyonu gereklidir
- Video indirme için uygun lisans ve izinler alınmalıdır
- TikTok'un kullanım şartlarına uygun hareket edilmelidir

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## Destek

Sorunlar için GitHub Issues kullanın.

## Katkıda Bulunma

Pull request'ler memnuniyetle karşılanır. Büyük değişiklikler için lütfen önce bir issue açın.
\n+## Android Geliştirme Scripti (Konteyner Ortamı)
\n+Codespaces veya KVM erişimi olmayan bir Linux konteynerinde x86 emülatör genellikle çalışmaz. Bu repo'ya `dev-android.sh` eklenmiştir. Yapabilecekleri:
\n+- Metro bundler'ı arka planda başlatır.
- Cihaz bağlı değilse emülatörü başlatmayı dener; KVM yoksa uyarı verir.
- Ardından `react-native run-android` komutunu çağırır.
\n+Kullanım:
```bash
./dev-android.sh
```
\n+Eğer emülatör KVM hatası ile düşerse bir fiziksel Android cihazı USB ile bağlayın:
```bash
adb devices        # Cihaz listelenmeli
./dev-android.sh   # Yükleme fiziksel cihaza gider
```
\n+Yerel makinede (KVM etkin) daha iyi performans için Android Studio'dan bir AVD açıp script yerine:
```bash
emulator -avd TikTokDownloader_AVD &
npx react-native start
npx react-native run-android
```
\n+Not: Konteyner içinde iOS simülatörü çalıştırılamaz; iOS için macOS + Xcode gerekir.