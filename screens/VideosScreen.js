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

const getVideoUrl = (v) => (v?.url ?? v?.url_video ?? ''); // ✅ admite url_video o url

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
  const [videos, setVideos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [videoSeleccionado, setVideoSeleccionado] = useState(null);

  const BASE_URL =
    Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

  // 🔹 Cargar lista de videos
  useEffect(() => {
    fetch(`${BASE_URL}/videos`)
      .then((res) => res.json())
      .then((data) => setVideos(data))
      .catch((err) => console.error('❌ Error cargando videos:', err));
  }, []);

  // 🔹 Al enfocar la pantalla, si viene un video desde Home, abrir modal
  useFocusEffect(
    useCallback(() => {
      if (route.params?.video) {
        setVideoSeleccionado(route.params.video);
        setModalVisible(true);
      }
      // no cleanup necesario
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

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => abrirModal(item)}>
      <Text style={styles.cardTitle}>🎥 {item.titulo}</Text>
      {/* si quieres mostrar algo más aquí (miniatura/texto), agrégalo */}
    </TouchableOpacity>
  );

  const urlActual = getVideoUrl(videoSeleccionado);
  const youTubeId = extraerYouTubeID(urlActual);
  const mostrarYouTube = esYouTube(urlActual) && youTubeId;
  const mostrarArchivo = esVideoArchivo(urlActual);

  return (
    <GradientBackground>
      <View style={styles.container}>
        <Text style={styles.header}>🎥 Videos</Text>

        <FlatList
          data={videos}
          keyExtractor={(item) => `video-${item.id}`}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />

        {/* Modal del video */}
        <Modal visible={modalVisible} animationType="slide" onRequestClose={cerrarModal}>
          <View style={styles.modalContainer}>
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
  container: { flex: 1, padding: 20 },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#007bff',
  },
  card: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#fff',
    marginBottom: 10,
    elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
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
