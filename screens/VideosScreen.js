import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Image,
  Platform,
} from 'react-native';
import { useRoute, useFocusEffect } from '@react-navigation/native';
import { Video } from 'expo-av';
import YoutubePlayer from 'react-native-youtube-iframe';
import GradientBackground from '../components/GradientBackground';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const getVideoUrl = (v) => (v?.url ?? v?.url_video ?? '');
const esYouTube = (url) =>
  typeof url === 'string' &&
  (url.includes('youtube.com') || url.includes('youtu.be'));
const esVideoArchivo = (url) =>
  typeof url === 'string' && /\.(mp4|mov|webm)(\?.*)?$/i.test(url);
const extraerYouTubeID = (url) => {
  if (typeof url !== 'string') return null;
  const regExp = /(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);
  return match && match[1] ? match[1] : null;
};

export default function VideosScreen() {
  const route = useRoute();
  const insets = useSafeAreaInsets(); // 👈 obtiene márgenes seguros
  const [videos, setVideos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [videoSeleccionado, setVideoSeleccionado] = useState(null);

  const BASE_URL =
    Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

  useEffect(() => {
    fetch(`${BASE_URL}/videos`)
      .then((res) => res.json())
      .then((data) => setVideos(data))
      .catch((err) => console.error('❌ Error cargando videos:', err));
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (route.params?.video) {
        setVideoSeleccionado(route.params.video);
        setModalVisible(true);
      }
    }, [route.params?.video])
  );

  const abrirModal = (video) => {
    setVideoSeleccionado(video);
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setVideoSeleccionado(null);
  };

  const renderItem = ({ item }) => {
    const url = getVideoUrl(item);
    const thumb = esYouTube(url)
      ? `https://img.youtube.com/vi/${extraerYouTubeID(url)}/hqdefault.jpg`
      : item.thumbnail || 'https://via.placeholder.com/400x200.png?text=Video';

    return (
      <TouchableOpacity style={styles.card} onPress={() => abrirModal(item)} activeOpacity={0.9}>
        <Image source={{ uri: thumb }} style={styles.thumbnail} />
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {item.titulo}
          </Text>
          <Text style={styles.cardAuthor}>
            {item.autor ? `✍️ ${item.autor}` : 'Autor desconocido'}
          </Text>
          <Text style={styles.cardDate}>
            {item.fecha_publicacion
              ? new Date(item.fecha_publicacion).toLocaleDateString()
              : ''}
          </Text>
          {item.descripcion ? (
            <Text style={styles.cardDescription} numberOfLines={2}>
              {item.descripcion}
            </Text>
          ) : null}
        </View>
      </TouchableOpacity>
    );
  };

  const urlActual = getVideoUrl(videoSeleccionado);
  const youTubeId = extraerYouTubeID(urlActual);
  const mostrarYouTube = esYouTube(urlActual) && youTubeId;
  const mostrarArchivo = esVideoArchivo(urlActual);

  return (
    <GradientBackground>
      <View style={[styles.container, { paddingBottom: insets.bottom + 10 }]}>
        <Text style={styles.header}>🎥 Videos</Text>

        <FlatList
          data={videos}
          keyExtractor={(item) => `video-${item.id}`}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: insets.bottom + 30 }} // 👈 respeta footer
          showsVerticalScrollIndicator={false}
        />

        {/* Modal del video */}
        <Modal visible={modalVisible} animationType="slide" onRequestClose={cerrarModal}>
          <View style={[styles.modalContainer, { paddingBottom: insets.bottom + 10 }]}>
            <Text style={styles.modalTitle}>{videoSeleccionado?.titulo}</Text>

            {!!urlActual && (
              mostrarYouTube ? (
                <YoutubePlayer height={220} play={false} videoId={youTubeId} />
              ) : mostrarArchivo ? (
                <Video
                  source={{ uri: urlActual }}
                  style={{ width: '100%', height: 220 }}
                  useNativeControls
                  resizeMode="contain"
                />
              ) : (
                <Image
                  source={{ uri: urlActual }}
                  style={{ width: '100%', height: 220 }}
                  resizeMode="contain"
                />
              )
            )}

            <Text style={styles.modalDescription}>
              {videoSeleccionado?.descripcion || 'Sin descripción'}
            </Text>

            <TouchableOpacity style={styles.closeButton} onPress={cerrarModal}>
              <Text style={styles.closeText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#007bff',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    marginBottom: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  thumbnail: { width: '100%', height: 180 },
  cardContent: { padding: 12 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  cardAuthor: { fontSize: 14, color: '#666', marginTop: 4 },
  cardDate: { fontSize: 12, color: '#999', marginBottom: 6 },
  cardDescription: { fontSize: 14, color: '#555', marginTop: 4 },
  modalContainer: { flex: 1, padding: 20, backgroundColor: '#fff' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  modalDescription: { marginTop: 10, fontSize: 16, textAlign: 'center' },
  closeButton: {
    marginTop: 20,
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeText: { color: '#fff', fontSize: 16 },
});
