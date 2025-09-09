import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import GradientBackground from '../components/GradientBackground';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';

const DonationsScreen = () => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleDonate = (url) => {
    Linking.openURL(url);
  };

  useEffect(() => {
    fetch('http://10.0.2.2:3000/donaciones') // ⚠️ 10.0.2.2 si usas emulador Android
      .then((res) => res.json())
      .then((data) => {
        setDonations(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('❌ Error al cargar donaciones:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <GradientBackground>
        <SafeAreaView style={{ flex: 1 }}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#fff" />
            <Text style={{ color: theme.textColor }}>Cargando donaciones...</Text>
          </View>
        </SafeAreaView>
      </GradientBackground>
    );
  }

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }}>
        {/* 🔹 HEADER FIJO */}
        <View style={styles.headerContainer}>
          <Text style={styles.header}>💝 Donaciones</Text>
        </View>

        {/* 🔹 CONTENIDO SCROLLABLE */}
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingBottom: insets.bottom + 80 }, // respeta el footer
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.list}>
            {donations.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.card}
                onPress={() => handleDonate(item.url)}
                activeOpacity={0.8}
              >
                <Image source={{ uri: item.imagen_url }} style={styles.image} />
                <Text
                  style={[styles.cardTitle, { color: theme.textColor }]}
                  numberOfLines={1}
                >
                  {item.titulo}
                </Text>
                <Text style={styles.cardSubtitle} numberOfLines={2}>
                  {item.descripcion}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: 10,
    paddingBottom: 15,
    alignItems: 'center',
    backgroundColor: 'transparent', // 👈 cámbialo si quieres un fondo sólido
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#007bff',
  },
  scroll: {
    paddingHorizontal: 15,
  },
  list: {
    flexDirection: 'column',
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
    marginHorizontal: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
    marginHorizontal: 8,
  },
});

export default DonationsScreen;
