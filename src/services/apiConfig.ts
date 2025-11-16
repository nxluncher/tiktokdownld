// API Configuration
// Bu dosyayı .gitignore'a ekleyin ve kendi API anahtarlarınızı kullanın

export const API_CONFIG = {
  // RapidAPI TikTok Downloader (Opsiyonel - premium özellikler için)
  // https://rapidapi.com/yi005/api/tiktok-video-no-watermark2
  RAPIDAPI_KEY: 'YOUR_RAPIDAPI_KEY_HERE',
  RAPIDAPI_HOST: 'tiktok-video-no-watermark2.p.rapidapi.com',
  
  // TikAPI.io (Opsiyonel - daha fazla özellik için)
  // https://tikapi.io
  TIKAPI_KEY: 'YOUR_TIKAPI_KEY_HERE',
  
  // Ücretsiz API Endpoints (Varsayılan)
  FREE_APIS: {
    TIKWM: 'https://www.tikwm.com/api',
    SNAPTIK: 'https://snaptik.app',
    TIKAPI_PUBLIC: 'https://api.tikapi.io/public',
  },
  
  // API Timeout (ms)
  TIMEOUT: 30000,
  
  // Retry settings
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000,
};

// API kullanım notları:
// 1. TikWM API - Ücretsiz, reliable, watermark yok
// 2. SnapTik - Ücretsiz, fallback olarak kullanılır
// 3. RapidAPI - Ücretli, premium özellikler (isteğe bağlı)
// 4. TikAPI.io - Ücretli, trend videolar için (isteğe bağlı)

export default API_CONFIG;
