import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Image,
  Dimensions,
} from 'react-native';
import axios from 'axios';
import { useTheme } from '../context/ThemeContext';
import GradientBackground from '../components/GradientBackground';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [anuncios, setAnuncios] = useState([]);
  const [eventos, setEventos] = useState([]);
  const [videos, setVideos] = useState([]);
  const { theme } = useTheme();

  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const BASE_URL =
    Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

  // 🔹 Últimos Anuncios (máx 5)
  useEffect(() => {
    axios.get(`${BASE_URL}/mensajes?limit=5`)
      .then((res) => setAnuncios(res.data))
      .catch((err) => console.error('❌ Error cargando anuncios:', err));
  }, []);

  // 🔹 Últimos Eventos (máx 5)
  useEffect(() => {
    axios.get(`${BASE_URL}/eventos?limit=5`)
      .then((res) => setEventos(res.data))
      .catch((err) => console.error('❌ Error cargando eventos:', err));
  }, []);

  // 🔹 Últimos Videos (máx 5)
  useEffect(() => {
    axios.get(`${BASE_URL}/videos?limit=5`)
      .then((res) => setVideos(res.data))
      .catch((err) => console.error('❌ Error cargando videos:', err));
  }, []);

  // 🔹 Autoplay del carrusel de eventos
  useEffect(() => {
    if (eventos.length > 0) {
      const interval = setInterval(() => {
        let nextIndex = (currentIndex + 1) % eventos.length;
        scrollRef.current?.scrollTo({ x: nextIndex * width, animated: true });
        setCurrentIndex(nextIndex);
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [currentIndex, eventos.length]);

  const renderAnuncio = (item) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.mainColor + '20' }]}
      onPress={() => navigation.navigate('Messages', { anuncio: item })}
    >
      <Text style={[styles.cardTitle, { color: theme.textColor }]} numberOfLines={1}>
        {item.contenido}
      </Text>
      <Text style={[styles.cardMeta, { color: theme.secondaryTextColor }]}>
        {item.autor} • {new Date(item.fecha_publicacion).toLocaleDateString()}
      </Text>
    </TouchableOpacity>
  );

 const renderEvento = (item) => (
  <TouchableOpacity
    activeOpacity={0.8}
    style={{ width }}
    onPress={() => navigation.navigate('Events', { evento: item })}
  >
    {/* Imagen del evento */}
    {item.imagen_url ? (
      <Image
        source={{ uri: item.imagen_url }}
        style={styles.eventImage}
        resizeMode="cover"
      />
    ) : (
      <View
        style={[
          styles.eventImage,
          { backgroundColor: '#ccc', justifyContent: 'center', alignItems: 'center' },
        ]}
      >
        <Text style={{ color: '#333' }}>📷 Sin imagen</Text>
      </View>
    )}
    {/* Texto sobre la imagen */}
    <View style={styles.eventOverlay}>
      <Text style={[styles.cardTitle, { color: '#fff' }]} numberOfLines={1}>
        {item.nombre}
      </Text>
      <Text style={[styles.cardMeta, { color: '#eee' }]}>
        {new Date(item.fecha_evento).toLocaleDateString()} •{' '}
        {item.lugar || 'Lugar no especificado'}
      </Text>
    </View>
  </TouchableOpacity>
);

  const renderVideo = (item) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.mainColor + '20' }]}
      onPress={() => navigation.navigate('Videos', { video: item })}
    >
      <Text style={[styles.cardTitle, { color: theme.textColor }]} numberOfLines={1}>
        🎥 {item.titulo}
      </Text>
    </TouchableOpacity>
  );

  return (
    <GradientBackground>
      <ScrollView contentContainerStyle={styles.container}>
        {/* 🔹 Carrusel de Eventos */}
        <Text style={[styles.sectionTitle, { color: theme.textColor }]}>
          📅 Próximos eventos
        </Text>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={{ width }}
        >
          {eventos.map((item) => (
            <View key={`evento-${item.id}`}>
              {renderEvento(item)}
            </View>
          ))}
        </ScrollView>

        {/* 🔹 Últimos Anuncios */}
        <Text style={[styles.sectionTitle, { color: theme.textColor }]}>
          📢 Últimos anuncios
        </Text>
        {anuncios.map((item) => (
          <View key={`anuncio-${item.id}`}>
            {renderAnuncio(item)}
          </View>
        ))}

        {/* 🔹 Últimos Videos */}
        <Text style={[styles.sectionTitle, { color: theme.textColor }]}>
          🎥 Últimos videos
        </Text>
        {videos.map((item) => (
          <View key={`video-${item.id}`}>
            {renderVideo(item)}
          </View>
        ))}
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 20,
  },
  card: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardMeta: {
    fontSize: 13,
    marginTop: 4,
  },
  eventImage: {
    width: width - 40,
    height: 200,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 10,
  },
  eventOverlay: {
    position: 'absolute',
    bottom: 25,
    left: 30,
    right: 30,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 8,
  },
});
