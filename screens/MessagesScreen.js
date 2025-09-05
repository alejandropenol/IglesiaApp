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

export default function AnunciosScreen({ route }) {
  const [mensajes, setMensajes] = useState([]);
  const [anuncioSeleccionado, setAnuncioSeleccionado] = useState(null);
  const { theme } = useTheme();

  const BASE_URL =
    Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

  useEffect(() => {
    axios.get(`${BASE_URL}/mensajes`)
      .then((res) => setMensajes(res.data))
      .catch((err) => console.error('❌ Error al cargar mensajes:', err));
  }, []);

  // ✅ Si viene anuncio desde Home → abre modal directamente
  useEffect(() => {
    if (route.params?.anuncio) {
      setAnuncioSeleccionado(route.params.anuncio);
    }
  }, [route.params]);

  const renderMensaje = ({ item }) => (
    <TouchableOpacity onPress={() => setAnuncioSeleccionado(item)}>
      <View style={styles.messageWrapper}>
        <View
          style={[
            styles.messageBubble,
            { backgroundColor: theme.mainColor + '20' },
          ]}
        >
          <Text
            style={[styles.messageText, { color: theme.textColor }]}
            numberOfLines={2}
          >
            {item.contenido}
          </Text>
          <View style={styles.metaInfo}>
            <Text style={[styles.metaText, { color: theme.textColor }]}>
              {item.autor}
            </Text>
            <Text style={[styles.timeText, { color: '#999' }]}>
              {new Date(item.fecha_publicacion).toLocaleTimeString()}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <GradientBackground>
      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.textColor }]}>📢 Anuncios</Text>
        <FlatList
          data={mensajes}
          keyExtractor={(item) => `msg-${item.id}`}
          renderItem={renderMensaje}
        />

        {/* ✅ Modal Detalle */}
        <Modal visible={!!anuncioSeleccionado} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              {anuncioSeleccionado && (
                <>
                  <Text style={styles.modalTitle}>📌 {anuncioSeleccionado.autor}</Text>
                  <Text style={styles.modalText}>{anuncioSeleccionado.contenido}</Text>
                  <Text style={styles.modalMeta}>
                    Publicado:{' '}
                    {new Date(
                      anuncioSeleccionado.fecha_publicacion
                    ).toLocaleString()}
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
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  messageWrapper: { alignItems: 'flex-start', marginBottom: 12 },
  messageBubble: { padding: 10, borderRadius: 10, maxWidth: '80%' },
  messageText: { fontSize: 16 },
  metaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  metaText: { fontSize: 12 },
  timeText: { fontSize: 12 },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000088',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '85%',
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  modalText: { fontSize: 16, marginBottom: 15 },
  modalMeta: { fontSize: 12, color: '#555' },
  closeButton: {
    backgroundColor: 'tomato',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
});
