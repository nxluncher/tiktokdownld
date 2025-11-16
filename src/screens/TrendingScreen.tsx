import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import {getTrendingVideos} from '../services/tiktokService';

interface Country {
  code: string;
  name: string;
  flag: string;
}

interface Video {
  id?: string;
  thumbnail: string;
  title: string;
  author: string;
  likes: number;
  comments: number;
  shares: number;
}

const countries = [
  {code: 'TR', name: 'Türkiye', flag: '🇹🇷'},
  {code: 'US', name: 'ABD', flag: '🇺🇸'},
  {code: 'GB', name: 'İngiltere', flag: '🇬🇧'},
  {code: 'DE', name: 'Almanya', flag: '🇩🇪'},
  {code: 'FR', name: 'Fransa', flag: '🇫🇷'},
  {code: 'ES', name: 'İspanya', flag: '🇪🇸'},
  {code: 'IT', name: 'İtalya', flag: '🇮🇹'},
  {code: 'BR', name: 'Brezilya', flag: '🇧🇷'},
  {code: 'MX', name: 'Meksika', flag: '🇲🇽'},
  {code: 'JP', name: 'Japonya', flag: '🇯🇵'},
];

const TrendingScreen = () => {
  const [selectedCountry, setSelectedCountry] = useState('TR');
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTrendingVideos();
  }, [selectedCountry]);

  const loadTrendingVideos = async () => {
    setLoading(true);
    try {
      const data = await getTrendingVideos(selectedCountry);
      setVideos(data);
    } catch (error) {
      console.error('Trend videolar yüklenemedi:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderCountry = ({item}: {item: Country}) => (
    <TouchableOpacity
      style={[
        styles.countryButton,
        selectedCountry === item.code && styles.countryButtonActive,
      ]}
      onPress={() => setSelectedCountry(item.code)}>
      <Text style={styles.flag}>{item.flag}</Text>
      <Text
        style={[
          styles.countryName,
          selectedCountry === item.code && styles.countryNameActive,
        ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderVideo = ({item}: {item: Video}) => (
    <TouchableOpacity style={styles.videoCard}>
      <Image source={{uri: item.thumbnail}} style={styles.thumbnail} />
      <View style={styles.videoInfo}>
        <Text style={styles.videoTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.videoAuthor}>@{item.author}</Text>
        <View style={styles.stats}>
          <Text style={styles.statText}>❤️ {item.likes}</Text>
          <Text style={styles.statText}>💬 {item.comments}</Text>
          <Text style={styles.statText}>🔄 {item.shares}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        data={countries}
        renderItem={renderCountry}
        keyExtractor={item => item.code}
        style={styles.countryList}
        showsHorizontalScrollIndicator={false}
      />

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF0050" />
          <Text style={styles.loadingText}>Trend videolar yükleniyor...</Text>
        </View>
      ) : (
        <FlatList
          data={videos}
          renderItem={renderVideo}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.videoList}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Trend video bulunamadı</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  countryList: {
    maxHeight: 80,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  countryButton: {
    padding: 15,
    marginHorizontal: 5,
    borderRadius: 10,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
  },
  countryButtonActive: {
    backgroundColor: '#FF0050',
  },
  flag: {
    fontSize: 24,
    marginBottom: 5,
  },
  countryName: {
    color: '#888',
    fontSize: 12,
  },
  countryNameActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  videoList: {
    padding: 10,
  },
  videoCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    marginBottom: 15,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: 200,
    backgroundColor: '#333',
  },
  videoInfo: {
    padding: 15,
  },
  videoTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  videoAuthor: {
    color: '#888',
    fontSize: 14,
    marginBottom: 10,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statText: {
    color: '#fff',
    fontSize: 14,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#888',
    marginTop: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
  },
});

export default TrendingScreen;
