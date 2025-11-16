import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import {downloadTikTokVideo} from '../services/tiktokService';

const DownloadScreen = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (!url.trim()) {
      Alert.alert('Hata', 'Lütfen bir TikTok bağlantısı girin');
      return;
    }

    if (!url.includes('tiktok.com')) {
      Alert.alert('Hata', 'Geçerli bir TikTok bağlantısı girin');
      return;
    }

    setLoading(true);
    try {
      await downloadTikTokVideo(url);
      Alert.alert('Başarılı', 'Video indirildi!');
      setUrl('');
    } catch (error) {
      Alert.alert('Hata', 'Video indirilemedi. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  const handlePaste = async () => {
    // Clipboard'dan yapıştırma işlevi
    // react-native'de @react-native-clipboard/clipboard kullanılabilir
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>TikTok Video İndir</Text>
        <Text style={styles.subtitle}>
          Video bağlantısını yapıştırın ve indirin
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="TikTok video bağlantısını buraya yapıştırın"
            placeholderTextColor="#666"
            value={url}
            onChangeText={setUrl}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <TouchableOpacity style={styles.pasteButton} onPress={handlePaste}>
            <Text style={styles.pasteButtonText}>Yapıştır</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.downloadButton, loading && styles.downloadButtonDisabled]}
          onPress={handleDownload}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.downloadButtonText}>İndir</Text>
          )}
        </TouchableOpacity>

        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Nasıl Kullanılır?</Text>
          <Text style={styles.infoText}>
            1. TikTok uygulamasında videoyu açın{'\n'}
            2. Paylaş butonuna tıklayın{'\n'}
            3. "Bağlantıyı Kopyala" seçeneğini seçin{'\n'}
            4. Buraya geri dönün ve yapıştırın{'\n'}
            5. İndir butonuna tıklayın
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    marginBottom: 30,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginRight: 10,
  },
  pasteButton: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
  },
  pasteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  downloadButton: {
    backgroundColor: '#FF0050',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  downloadButtonDisabled: {
    opacity: 0.6,
  },
  downloadButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoContainer: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 10,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#888',
    lineHeight: 24,
  },
});

export default DownloadScreen;
