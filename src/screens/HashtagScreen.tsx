import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {getRelatedHashtags, getHashtagStats} from '../services/tiktokService';

interface RelatedHashtag {
  name: string;
  views: number;
  posts: number;
  trending: boolean;
}

interface HashtagStats {
  name: string;
  totalViews: number;
  totalPosts: number;
  engagementRate: number;
  rank: number;
}

const HashtagScreen = () => {
  const [hashtag, setHashtag] = useState('');
  const [relatedTags, setRelatedTags] = useState<RelatedHashtag[]>([]);
  const [stats, setStats] = useState<HashtagStats | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!hashtag.trim()) {
      return;
    }

    setLoading(true);
    try {
      const cleanHashtag = hashtag.replace('#', '');
      const [related, hashtagStats] = await Promise.all([
        getRelatedHashtags(cleanHashtag),
        getHashtagStats(cleanHashtag),
      ]);
      setRelatedTags(related);
      setStats(hashtagStats);
    } catch (error) {
      console.error('Hashtag araması başarısız:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyHashtag = (tag: string) => {
    // Clipboard kopyalama işlevi
    // @react-native-clipboard/clipboard kullanılabilir
  };

  const renderHashtag = ({item}: {item: RelatedHashtag}) => (
    <TouchableOpacity
      style={styles.hashtagCard}
      onPress={() => copyHashtag(item.name)}>
      <View style={styles.hashtagHeader}>
        <Text style={styles.hashtagName}>#{item.name}</Text>
        <Icon name="content-copy" size={20} color="#888" />
      </View>
      <View style={styles.hashtagStats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{formatNumber(item.views)}</Text>
          <Text style={styles.statLabel}>Görüntülenme</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{formatNumber(item.posts)}</Text>
          <Text style={styles.statLabel}>Gönderi</Text>
        </View>
      </View>
      <View style={styles.trendIndicator}>
        <Icon
          name={item.trending ? 'trending-up' : 'trending-neutral'}
          size={16}
          color={item.trending ? '#00FF00' : '#888'}
        />
        <Text
          style={[
            styles.trendText,
            {color: item.trending ? '#00FF00' : '#888'},
          ]}>
          {item.trending ? 'Trend' : 'Normal'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const formatNumber = (num: number): string => {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1) + 'B';
    }
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Hashtag Önerisi</Text>
        <Text style={styles.subtitle}>
          Hashtag girin ve benzer trendleri keşfedin
        </Text>

        <View style={styles.searchContainer}>
          <Icon
            name="pound"
            size={24}
            color="#888"
            style={styles.hashtagIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Hashtag girin (# olmadan)"
            placeholderTextColor="#666"
            value={hashtag}
            onChangeText={setHashtag}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <TouchableOpacity
          style={styles.searchButton}
          onPress={handleSearch}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.searchButtonText}>Ara</Text>
          )}
        </TouchableOpacity>

        {stats && (
          <View style={styles.mainStatsCard}>
            <Text style={styles.mainHashtag}>#{stats.name}</Text>
            <View style={styles.mainStatsGrid}>
              <View style={styles.mainStatItem}>
                <Text style={styles.mainStatValue}>
                  {formatNumber(stats.totalViews)}
                </Text>
                <Text style={styles.mainStatLabel}>Toplam Görüntülenme</Text>
              </View>
              <View style={styles.mainStatItem}>
                <Text style={styles.mainStatValue}>
                  {formatNumber(stats.totalPosts)}
                </Text>
                <Text style={styles.mainStatLabel}>Toplam Gönderi</Text>
              </View>
              <View style={styles.mainStatItem}>
                <Text style={styles.mainStatValue}>
                  {stats.engagementRate}%
                </Text>
                <Text style={styles.mainStatLabel}>Etkileşim Oranı</Text>
              </View>
              <View style={styles.mainStatItem}>
                <Text style={styles.mainStatValue}>
                  #{stats.rank}
                </Text>
                <Text style={styles.mainStatLabel}>Sıralama</Text>
              </View>
            </View>
          </View>
        )}

        {relatedTags.length > 0 && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>
              Benzer Hashtaglar ({relatedTags.length})
            </Text>
            <FlatList
              data={relatedTags}
              renderItem={renderHashtag}
              keyExtractor={(item, index) => index.toString()}
              scrollEnabled={false}
            />
          </View>
        )}

        {!loading && relatedTags.length === 0 && stats === null && (
          <View style={styles.emptyContainer}>
            <Icon name="pound-box-outline" size={64} color="#333" />
            <Text style={styles.emptyText}>
              Hashtag girin ve benzer trendleri keşfedin
            </Text>
          </View>
        )}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  hashtagIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#fff',
    padding: 15,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#FF0050',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  mainStatsCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  mainHashtag: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF0050',
    textAlign: 'center',
    marginBottom: 20,
  },
  mainStatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  mainStatItem: {
    width: '48%',
    backgroundColor: '#0a0a0a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  mainStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  mainStatLabel: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
  },
  resultsContainer: {
    marginTop: 10,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  hashtagCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  hashtagHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  hashtagName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  hashtagStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#333',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF0050',
    marginBottom: 3,
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
  },
  trendIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
  trendText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});

export default HashtagScreen;
