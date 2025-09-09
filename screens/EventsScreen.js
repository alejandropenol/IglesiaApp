import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Share,
  Platform,
} from 'react-native';
import { Video } from 'expo-av';
import YoutubePlayer from 'react-native-youtube-iframe';
import GradientBackground from '../components/GradientBackground';
import { useRoute } from '@react-navigation/native';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context'; // 👈 SafeArea

const obtenerMesYDia = (fechaStr) => {
  const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const fecha = new Date(fechaStr);
  return {
    dia: fecha.getDate().toString().padStart(2, '0'),
    mes: meses[fecha.getMonth()],
  };
};

const esVideoArchivo = (url) =>
  url && (url.endsWith('.mp4') || url.endsWith('.mov') || url.endsWith('.webm'));

const esYouTube = (url) =>
  url && (url.includes('youtube.com') || url.includes('youtu.be'));

const extraerYouTubeID = (url) => {
  const regExp = /(?:youtube\.com\/.*v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);
  return match && match[1] ? match[1] : null;
};

const EventosScreen = () => {
  const [eventos, setEventos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [eventoSeleccionado, setEventoSeleccionado] = useState(null);

  const route = useRoute();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const urlBase = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

    fetch(`${urlBase}/eventos`)
      .then((response) => response.json())
      .then((data) => setEventos(data))
      .catch((error) => console.error('Error al obtener eventos:', error));
  }, []);

  useEffect(() => {
    if (route.params?.evento) {
      setEventoSeleccionado(route.params.evento);
      setModalVisible(true);
    }
  }, [route.params]);

  const abrirModal = (evento) => {
    setEventoSeleccionado(evento);
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setEventoSeleccionado(null);
  };

  const compartirEvento = async () => {
    if (!eventoSeleccionado) return;

    try {
      await Share.share({
        message: `Mira este evento: ${eventoSeleccionado.nombre}\n${eventoSeleccionado.descripcion}\n${eventoSeleccionado.imagen_url}`,
      });
    } catch (error) {
      console.error('Error al compartir:', error);
    }
  };

  const renderItem = ({ item }) => {
    const fecha = obtenerMesYDia(item.fecha_evento);
    const videoUrl = item.imagen_url;
    const isYouTube = esYouTube(videoUrl);
    const isVideoFile = esVideoArchivo(videoUrl);
    const youtubeId = extraerYouTubeID(videoUrl);

    return (
      <TouchableOpacity onPress={() => abrirModal(item)} style={styles.card}>
        {/* Fecha lateral */}
        <View style={styles.fechaContainer}>
          <Text style={styles.dia}>{fecha.dia}</Text>
          <Text style={styles.mes}>{fecha.mes}</Text>
        </View>

        {/* Contenido principal */}
        <View style={styles.contenido}>
          {isYouTube && youtubeId ? (
            <YoutubePlayer height={150} play={false} videoId={youtubeId} />
          ) : isVideoFile ? (
            <Video
              source={{ uri: videoUrl }}
              style={styles.media}
              useNativeControls
              resizeMode="cover"
            />
          ) : (
            <Image
              source={{ uri: videoUrl }}
              style={styles.media}
              resizeMode="cover"
            />
          )}

          <View style={styles.textoContainer}>
            <Text style={styles.titulo}>{item.nombre}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }}>
        {/* 🔹 HEADER FIJO */}
        <View style={styles.headerContainer}>
          <Text style={styles.header}>📅 Eventos</Text>
        </View>

        {/* 🔹 LISTA SCROLLABLE */}
        <FlatList
          data={eventos}
          key={'grid-1'}
          numColumns={1}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={[
            styles.lista,
            { paddingBottom: insets.bottom + 80 }, // 👈 respeta footer
          ]}
        />

        {/* Modal Detalle Evento */}
        <Modal visible={modalVisible} animationType="slide" onRequestClose={cerrarModal}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitulo}>{eventoSeleccionado?.nombre}</Text>

            {eventoSeleccionado?.imagen_url && (
              esYouTube(eventoSeleccionado.imagen_url) &&
              extraerYouTubeID(eventoSeleccionado.imagen_url) ? (
                <YoutubePlayer
                  height={220}
                  play={false}
                  videoId={extraerYouTubeID(eventoSeleccionado.imagen_url)}
                />
              ) : esVideoArchivo(eventoSeleccionado.imagen_url) ? (
                <Video
                  source={{ uri: eventoSeleccionado.imagen_url }}
                  style={{ width: '100%', height: 220 }}
                  useNativeControls
                  resizeMode="contain"
                />
              ) : (
                <Image
                  source={{ uri: eventoSeleccionado.imagen_url }}
                  style={{ width: '100%', height: 220 }}
                  resizeMode="contain"
                />
              )
            )}

            <Text style={styles.modalLabel}>Descripción:</Text>
            <Text style={styles.modalDescripcion}>{eventoSeleccionado?.descripcion}</Text>

            <Text style={styles.modalLabel}>Lugar:</Text>
            <Text style={styles.modalDescripcion}>{eventoSeleccionado?.lugar || 'No especificado'}</Text>

            <Text style={styles.modalLabel}>Fecha:</Text>
            <Text style={styles.modalDescripcion}>{eventoSeleccionado?.fecha_evento || 'No especificada'}</Text>

            <Text style={styles.modalLabel}>Hora:</Text>
            <Text style={styles.modalDescripcion}>{eventoSeleccionado?.hora_evento || 'No especificada'}</Text>

            <View style={styles.botonesModal}>
              <TouchableOpacity onPress={compartirEvento} style={styles.boton}>
                <Text style={styles.botonTexto}>Compartir</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={cerrarModal} style={[styles.boton, styles.botonCerrar]}>
                <Text style={styles.botonTexto}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: 10,
    paddingBottom: 15,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#007bff',
  },
  lista: {
    padding: 8,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    margin: 5,
    overflow: 'hidden',
    elevation: 3,
  },
  fechaContainer: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#007bff',
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 6,
    zIndex: 1,
  },
  dia: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  mes: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
  },
  contenido: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  media: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  textoContainer: {
    padding: 10,
  },
  titulo: {
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  modalTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalLabel: {
    marginTop: 10,
    fontWeight: 'bold',
    fontSize: 16,
    color: '#007bff',
  },
  modalDescripcion: {
    marginTop: 2,
    fontSize: 16,
    color: '#333',
  },
  botonesModal: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30,
  },
  boton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  botonCerrar: {
    backgroundColor: '#6c757d',
  },
  botonTexto: {
    color: '#fff',
    fontSize: 16,
  },
});

export default EventosScreen;
