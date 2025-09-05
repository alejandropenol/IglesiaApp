import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import axios from 'axios';
import { useTheme } from '../context/ThemeContext';
import GradientBackground from '../components/GradientBackground';

export default function HomeScreen({ navigation }) {
  const [anuncios, setAnuncios] = useState([]);
  const [eventos, setEventos] = useState([]);
  const [videos, setVideos] = useState([]);
  const { theme } = useTheme();

  const BASE_URL =
    Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

  // 🔹 Últimos Anuncios
  useEffect(() => {
    axios.get(`${BASE_URL}/mensajes?limit=3`)
      .then((res) => setAnuncios(res.data))
      .catch((err) => console.error('❌ Error cargando anuncios:', err));
  }, []);

  // 🔹 Últimos Eventos
  useEffect(() => {
    axios.get(`${BASE_URL}/eventos?limit=3`)
      .then((res) => setEventos(res.data))
      .catch((err) => console.error('❌ Error cargando eventos:', err));
  }, []);

  // 🔹 Últimos Videos
  useEffect(() => {
    axios.get(`${BASE_URL}/videos?limit=3`)
      .then((res) => setVideos(res.data))
      .catch((err) => console.error('❌ Error cargando videos:', err));
  }, []);

  // 🔹 Render Anuncio
  const renderAnuncio = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.mainColor + '20' }]}
      onPress={() => navigation.navigate('Messages', { anuncio: item })}
    >
      <Text style={[styles.cardTitle, { color: theme.textColor }]} numberOfLines={1}>
        {item.contenido}
      </Text>
      <Text style={[styles.cardMeta, { color: theme.textColor }]}>
        {item.autor} • {new Date(item.fecha_publicacion).toLocaleDateString()}
      </Text>
    </TouchableOpacity>
  );

  // 🔹 Render Evento
  const renderEvento = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.mainColor + '20' }]}
      onPress={() => navigation.navigate('Events', { evento: item })}
    >
      <Text style={[styles.cardTitle, { color: theme.textColor }]} numberOfLines={1}>
        {item.nombre}
      </Text>
      <Text style={[styles.cardMeta, { color: theme.textColor }]}>
        {new Date(item.fecha_evento).toLocaleDateString()} • {item.lugar || 'Lugar no especificado'}
      </Text>
    </TouchableOpacity>
  );

  // 🔹 Render Video
  const renderVideo = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.mainColor + '20' }]}
      onPress={() => navigation.navigate('Videos', { video: item })} // ✅ Envia el video seleccionado
    >
      <Text style={[styles.cardTitle, { color: theme.textColor }]} numberOfLines={1}>
        🎥 {item.titulo}
      </Text>
    </TouchableOpacity>
  );

  return (
    <GradientBackground>
      <View style={styles.container}>
        {/* 🔹 Últimos Anuncios */}
        <Text style={[styles.sectionTitle, { color: theme.textColor }]}>
          📢 Últimos anuncios
        </Text>
        <FlatList
          data={anuncios}
          keyExtractor={(item) => `anuncio-${item.id}`}
          renderItem={renderAnuncio}
        />

        {/* 🔹 Últimos Eventos */}
        <Text style={[styles.sectionTitle, { color: theme.textColor, marginTop: 20 }]}>
          📅 Próximos eventos
        </Text>
        <FlatList
          data={eventos}
          keyExtractor={(item) => `evento-${item.id}`}
          renderItem={renderEvento}
        />

        {/* 🔹 Últimos Videos */}
        <Text style={[styles.sectionTitle, { color: theme.textColor, marginTop: 20 }]}>
          🎥 Últimos videos
        </Text>
        <FlatList
          data={videos}
          keyExtractor={(item) => `video-${item.id}`}
          renderItem={renderVideo}
        />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  card: { padding: 12, borderRadius: 10, marginBottom: 10 },
  cardTitle: { fontSize: 16, fontWeight: '500' },
  cardMeta: { fontSize: 12, marginTop: 4 },
});
