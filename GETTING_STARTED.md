# 🎬 TikTok İndirici - Çalıştırma Talimatları

## ✅ Kurulum Tamamlandı!

Uygulama başarıyla oluşturuldu ve bağımlılıklar yüklendi.

## 📱 Uygulamayı Çalıştırma

### Seçenek 1: Android Emulator/Cihaz

1. **Android Studio'yu açın** ve bir emulator başlatın VEYA
2. **Android telefonu USB ile bağlayın** (USB debugging açık olmalı)
3. Terminal'de şu komutu çalıştırın:

```bash
npx react-native run-android
```

### Seçenek 2: Metro Bundler (Geliştirme Sunucusu)

1. Metro bundler'ı başlatın:

```bash
npx react-native start
```

2. Yeni bir terminal açın ve:
   - Android için: `npx react-native run-android`
   - iOS için: `npx react-native run-ios` (sadece Mac'te)

### Seçenek 3: Fiziksel Telefon ile Test (QR Kod)

Expo kullanarak telefonda test etmek için:

```bash
npm install -g expo-cli
npx expo start
```

Ardından Expo Go uygulamasıyla QR kodu okutun.

## 🎯 Uygulama Özellikleri

### 5 Ana Ekran:

1. **📥 İndir** - TikTok videoları indirin
2. **🔥 Trendler** - Ülkelere göre trend videolar
3. **📊 Analitik** - Kullanıcı analizi ve istatistikler
4. **💾 Kaydedilenler** - Klasör bazlı video yönetimi  
5. **#️⃣ Hashtag** - Hashtag önerileri ve analiz

## 🛠️ Geliştirme

### Dosya Yapısı

```
src/
├── screens/          # 5 ana ekran
│   ├── DownloadScreen.tsx
│   ├── TrendingScreen.tsx
│   ├── AnalyticsScreen.tsx
│   ├── SavedScreen.tsx
│   └── HashtagScreen.tsx
├── services/         # API servisleri
│   ├── tiktokService.ts
│   └── storageService.ts
└── types/            # TypeScript tanımları
    └── declarations.d.ts
```

### API Entegrasyonu

`src/services/tiktokService.ts` dosyasındaki API URL'lerini değiştirin:

```typescript
const API_BASE_URL = 'https://your-api-url.com';
```

## 🚀 Production Build

### Android APK Oluşturma

```bash
cd android
./gradlew assembleRelease
```

APK dosyası: `android/app/build/outputs/apk/release/app-release.apk`

### Play Store AAB Oluşturma

```bash
cd android
./gradlew bundleRelease
```

AAB dosyası: `android/app/build/outputs/bundle/release/app-release.aab`

## 📋 Gereksinimler

- ✅ Node.js 16+ (Yüklü)
- ✅ React Native CLI (Yüklü)
- ✅ npm paketleri (Yüklü)
- ⚠️ Android Studio (Android build için gerekli)
- ⚠️ Xcode (iOS build için gerekli - sadece Mac)

## 🎨 Özelleştirme

- **Renkler**: `styles` objelerinde renkleri değiştirin
- **İkonlar**: Material Community Icons kullanılıyor
- **Temalar**: Siyah tema varsayılan olarak ayarlı

## 🔧 Sorun Giderme

### Metro bundler hataları:
```bash
npx react-native start --reset-cache
```

### Android build hataları:
```bash
cd android && ./gradlew clean
```

### Node modules sıfırlama:
```bash
rm -rf node_modules
npm install
```

## 📞 Destek

Sorular için GitHub Issues kullanın.

---

**🎉 Uygulamanız hazır! Yukarıdaki komutlardan birini kullanarak başlatın.**
