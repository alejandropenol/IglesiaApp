import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Platform,
} from 'react-native';
import axios from 'axios';
import { useTheme } from '../context/ThemeContext';
import GradientBackground from '../components/GradientBackground';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AnunciosScreen({ route }) {
  const [mensajes, setMensajes] = useState([]);
  const [anuncioSeleccionado, setAnuncioSeleccionado] = useState(null);
  const { theme } = useTheme();

  const BASE_URL =
    Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

  useEffect(() => {
    axios
      .get(`${BASE_URL}/mensajes`)
      .then((res) => setMensajes(res.data))
      .catch((err) => console.error('❌ Error al cargar mensajes:', err));
  }, []);

  // ✅ Abrir modal si viene anuncio desde Home
  useEffect(() => {
    if (route.params?.anuncio) {
      setAnuncioSeleccionado(route.params.anuncio);
    }
  }, [route.params]);

  const renderMensaje = ({ item }) => (
    <TouchableOpacity onPress={() => setAnuncioSeleccionado(item)} activeOpacity={0.8}>
      <View style={[styles.card, { backgroundColor: theme.mainColor + '15' }]}>
        <Text style={[styles.cardContent, { color: theme.textColor }]} numberOfLines={3}>
          {item.contenido}
        </Text>
        <View style={styles.cardFooter}>
          <Text style={[styles.author, { color: theme.textColor }]}>
            ✍️ {item.autor}
          </Text>
          <Text style={styles.time}>
            {new Date(item.fecha_publicacion).toLocaleDateString()} ·{' '}
            {new Date(item.fecha_publicacion).toLocaleTimeString()}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }}>
        {/* 🔹 HEADER FIJO */}
        <View style={styles.headerContainer}>
          <Text style={styles.header}>📢 Anuncios</Text>
        </View>

        {/* 🔹 LISTA */}
        <FlatList
          data={mensajes}
          keyExtractor={(item) => `msg-${item.id}`}
          renderItem={renderMensaje}
          contentContainerStyle={{ padding: 15, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        />

        {/* 🔹 MODAL DETALLE */}
        <Modal visible={!!anuncioSeleccionado} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              {anuncioSeleccionado && (
                <>
                  <Text style={styles.modalTitle}>📌 {anuncioSeleccionado.autor}</Text>
                  <Text style={styles.modalText}>{anuncioSeleccionado.contenido}</Text>
                  <Text style={styles.modalMeta}>
                    Publicado:{' '}
                    {new Date(anuncioSeleccionado.fecha_publicacion).toLocaleString()}
                  </Text>
                </>
              )}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setAnuncioSeleccionado(null)}
              >
                <Text style={{ color: '#fff' }}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ff9800',
  },
  card: {
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    fontSize: 16,
    marginBottom: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  author: {
    fontSize: 14,
    fontWeight: '600',
  },
  time: {
    fontSize: 12,
    color: '#888',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000088',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    width: '85%',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 5,
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  modalText: { fontSize: 16, marginBottom: 15 },
  modalMeta: { fontSize: 12, color: '#555' },
  closeButton: {
    backgroundColor: '#ff9800',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
});
