import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {getSavedVideos, createFolder, deleteVideo} from '../services/storageService';

interface SavedVideo {
  id: string;
  thumbnail: string;
  title: string;
  author: string;
  savedDate: string;
  folder: string;
  path?: string;
}

const SavedScreen = () => {
  const [videos, setVideos] = useState<SavedVideo[]>([]);
  const [folders, setFolders] = useState<string[]>([]);
  const [selectedFolder, setSelectedFolder] = useState('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const savedVideos = await getSavedVideos();
      setVideos(savedVideos);
      
      // Klasörleri çıkar
      const uniqueFolders = [...new Set(savedVideos.map((v: any) => v.folder))] as string[];
      setFolders(uniqueFolders);
    } catch (error) {
      console.error('Veriler yüklenemedi:', error);
    }
  };

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) {
      return;
    }

    try {
      await createFolder(newFolderName);
      setFolders([...folders, newFolderName]);
      setNewFolderName('');
      setModalVisible(false);
      Alert.alert('Başarılı', 'Klasör oluşturuldu');
    } catch (error) {
      Alert.alert('Hata', 'Klasör oluşturulamadı');
    }
  };

  const handleDeleteVideo = async (videoId: string) => {
    Alert.alert(
      'Video Sil',
      'Bu videoyu silmek istediğinize emin misiniz?',
      [
        {text: 'İptal', style: 'cancel'},
        {
          text: 'Sil',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteVideo(videoId);
              loadData();
            } catch (error) {
              Alert.alert('Hata', 'Video silinemedi');
            }
          },
        },
      ]
    );
  };

  const filteredVideos = selectedFolder === 'all'
    ? videos
    : videos.filter(v => v.folder === selectedFolder);

  const renderFolder = ({item}: {item: string}) => (
    <TouchableOpacity
      style={[
        styles.folderButton,
        selectedFolder === item && styles.folderButtonActive,
      ]}
      onPress={() => setSelectedFolder(item)}>
      <Icon
        name="folder"
        size={20}
        color={selectedFolder === item ? '#fff' : '#888'}
      />
      <Text
        style={[
          styles.folderText,
          selectedFolder === item && styles.folderTextActive,
        ]}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  const renderVideo = ({item}: {item: SavedVideo}) => (
    <View style={styles.videoCard}>
      <Image source={{uri: item.thumbnail}} style={styles.thumbnail} />
      <View style={styles.videoInfo}>
        <Text style={styles.videoTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.videoAuthor}>@{item.author}</Text>
        <Text style={styles.videoDate}>{item.savedDate}</Text>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteVideo(item.id)}>
        <Icon name="delete" size={24} color="#FF0050" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <FlatList
          horizontal
          data={['all', ...folders]}
          renderItem={renderFolder}
          keyExtractor={item => item}
          style={styles.folderList}
          showsHorizontalScrollIndicator={false}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setModalVisible(true)}>
          <Icon name="plus" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredVideos}
        renderItem={renderVideo}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.videoList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="folder-open" size={64} color="#333" />
            <Text style={styles.emptyText}>Henüz kaydedilmiş video yok</Text>
          </View>
        }
      />

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Yeni Klasör</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Klasör adı"
              placeholderTextColor="#666"
              value={newFolderName}
              onChangeText={setNewFolderName}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}>
                <Text style={styles.modalButtonText}>İptal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.createButton]}
                onPress={handleCreateFolder}>
                <Text style={styles.modalButtonText}>Oluştur</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
    paddingRight: 10,
  },
  folderList: {
    flex: 1,
    maxHeight: 60,
  },
  folderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginHorizontal: 5,
    borderRadius: 10,
    backgroundColor: '#1a1a1a',
  },
  folderButtonActive: {
    backgroundColor: '#FF0050',
  },
  folderText: {
    color: '#888',
    marginLeft: 8,
    fontSize: 14,
  },
  folderTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF0050',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoList: {
    padding: 10,
  },
  videoCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    marginBottom: 10,
    overflow: 'hidden',
  },
  thumbnail: {
    width: 120,
    height: 100,
    backgroundColor: '#333',
  },
  videoInfo: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
  },
  videoTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  videoAuthor: {
    color: '#888',
    fontSize: 12,
    marginBottom: 3,
  },
  videoDate: {
    color: '#666',
    fontSize: 11,
  },
  deleteButton: {
    padding: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
    marginTop: 20,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 25,
    width: '80%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalInput: {
    backgroundColor: '#333',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#333',
  },
  createButton: {
    backgroundColor: '#FF0050',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SavedScreen;
