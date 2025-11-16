import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {getUserAnalytics} from '../services/tiktokService';

interface Analytics {
  username: string;
  displayName: string;
  bio: string;
  followers: number;
  following: number;
  likes: number;
  videos: number;
  engagementRate: number;
  recentFollowers?: Array<{username: string; date: string}>;
  topVideos?: Array<{title: string; likes: number; comments: number}>;
}

const AnalyticsScreen = () => {
  const [username, setUsername] = useState('');
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!username.trim()) {
      return;
    }

    setLoading(true);
    try {
      const data = await getUserAnalytics(username);
      setAnalytics(data);
    } catch (error) {
      console.error('Analiz yapılamadı:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Kullanıcı Analizi</Text>
        <Text style={styles.subtitle}>
          TikTok kullanıcı adını girin ve detaylı analiz alın
        </Text>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.input}
            placeholder="Kullanıcı adını girin (@ olmadan)"
            placeholderTextColor="#666"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <TouchableOpacity
            style={styles.searchButton}
            onPress={handleAnalyze}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.searchButtonText}>Analiz Et</Text>
            )}
          </TouchableOpacity>
        </View>

        {analytics && (
          <View style={styles.analyticsContainer}>
            <View style={styles.profileSection}>
              <Text style={styles.displayName}>{analytics.displayName}</Text>
              <Text style={styles.usernameText}>@{analytics.username}</Text>
              <Text style={styles.bio}>{analytics.bio}</Text>
            </View>

            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>
                  {formatNumber(analytics.followers)}
                </Text>
                <Text style={styles.statLabel}>Takipçi</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>
                  {formatNumber(analytics.following)}
                </Text>
                <Text style={styles.statLabel}>Takip</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>
                  {formatNumber(analytics.likes)}
                </Text>
                <Text style={styles.statLabel}>Beğeni</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>
                  {formatNumber(analytics.videos)}
                </Text>
                <Text style={styles.statLabel}>Video</Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Son Takipçiler</Text>
              {analytics.recentFollowers?.map((follower, index) => (
                <View key={index} style={styles.followerItem}>
                  <Text style={styles.followerName}>@{follower.username}</Text>
                  <Text style={styles.followerDate}>{follower.date}</Text>
                </View>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Popüler Videolar</Text>
              {analytics.topVideos?.map((video, index) => (
                <View key={index} style={styles.videoItem}>
                  <Text style={styles.videoTitle} numberOfLines={2}>
                    {video.title}
                  </Text>
                  <View style={styles.videoStats}>
                    <Text style={styles.videoStat}>❤️ {formatNumber(video.likes)}</Text>
                    <Text style={styles.videoStat}>💬 {formatNumber(video.comments)}</Text>
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Etkileşim Oranı</Text>
              <View style={styles.engagementBar}>
                <View
                  style={[
                    styles.engagementFill,
                    {width: `${analytics.engagementRate}%`},
                  ]}
                />
                <Text style={styles.engagementText}>
                  %{analytics.engagementRate}
                </Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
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
  searchContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#1a1a1a',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 10,
  },
  searchButton: {
    backgroundColor: '#FF0050',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  analyticsContainer: {
    marginTop: 20,
  },
  profileSection: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  displayName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  usernameText: {
    fontSize: 16,
    color: '#888',
    marginBottom: 10,
  },
  bio: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 10,
    width: '48%',
    alignItems: 'center',
    marginBottom: 10,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF0050',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#888',
  },
  section: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  followerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  followerName: {
    color: '#fff',
    fontSize: 16,
  },
  followerDate: {
    color: '#888',
    fontSize: 12,
  },
  videoItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  videoTitle: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 5,
  },
  videoStats: {
    flexDirection: 'row',
    gap: 15,
  },
  videoStat: {
    color: '#888',
    fontSize: 12,
  },
  engagementBar: {
    height: 40,
    backgroundColor: '#333',
    borderRadius: 10,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  engagementFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#FF0050',
  },
  engagementText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    zIndex: 1,
  },
});

export default AnalyticsScreen;
