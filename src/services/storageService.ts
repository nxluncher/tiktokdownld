import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFS from 'react-native-fs';

const STORAGE_KEY = '@tiktok_saved_videos';
const FOLDERS_KEY = '@tiktok_folders';

// Kaydedilen videoları getir
export const getSavedVideos = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Videolar yüklenemedi:', error);
    return [];
  }
};

// Video kaydet
export const saveVideo = async (video: any) => {
  try {
    const videos = await getSavedVideos();
    const newVideo = {
      ...video,
      id: Date.now().toString(),
      savedDate: new Date().toLocaleDateString('tr-TR'),
      folder: video.folder || 'Tümü',
    };
    videos.push(newVideo);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(videos));
    return true;
  } catch (error) {
    console.error('Video kaydedilemedi:', error);
    return false;
  }
};

// Video sil
export const deleteVideo = async (videoId: string) => {
  try {
    const videos = await getSavedVideos();
    const video = videos.find((v: any) => v.id === videoId);
    
    // Dosyayı sil
    if (video && video.path) {
      const fileExists = await RNFS.exists(video.path);
      if (fileExists) {
        await RNFS.unlink(video.path);
      }
    }
    
    // Listeden çıkar
    const updatedVideos = videos.filter((v: any) => v.id !== videoId);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedVideos));
    return true;
  } catch (error) {
    console.error('Video silinemedi:', error);
    return false;
  }
};

// Klasör oluştur
export const createFolder = async (folderName: string) => {
  try {
    const folders = await getFolders();
    if (!folders.includes(folderName)) {
      folders.push(folderName);
      await AsyncStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
    }
    return true;
  } catch (error) {
    console.error('Klasör oluşturulamadı:', error);
    return false;
  }
};

// Klasörleri getir
export const getFolders = async () => {
  try {
    const data = await AsyncStorage.getItem(FOLDERS_KEY);
    return data ? JSON.parse(data) : ['Tümü'];
  } catch (error) {
    console.error('Klasörler yüklenemedi:', error);
    return ['Tümü'];
  }
};

// Videoyu klasöre taşı
export const moveVideoToFolder = async (videoId: string, folderName: string) => {
  try {
    const videos = await getSavedVideos();
    const updatedVideos = videos.map((v: any) => 
      v.id === videoId ? {...v, folder: folderName} : v
    );
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedVideos));
    return true;
  } catch (error) {
    console.error('Video taşınamadı:', error);
    return false;
  }
};
