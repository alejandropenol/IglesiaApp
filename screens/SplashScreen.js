import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const SplashScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const [splash, setSplash] = useState(null);

  useEffect(() => {
    // Llamar a tu backend (ajusta localhost si usas Expo en celular -> usa la IP de tu PC)
    fetch('http://10.0.2.2:3000/splash')
      .then(res => res.json())
      .then(data => {
        setSplash(data);
        // Navegar después del tiempo definido en DB
        setTimeout(() => {
          navigation.replace('Home');
        }, data.tiempo || 2000);
      })
      .catch(err => console.error('❌ Error cargando splash:', err));
  }, [navigation]);

  if (!splash) {
    return (
      <View style={[styles.container, { backgroundColor: theme.mainColor }]}>
        <ActivityIndicator size="large" color={theme.textColor} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.mainColor }]}>
      <Image
        source={{ uri: splash.logo_url }}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={[styles.title, { color: theme.textColor }]}>{splash.titulo}</Text>
      <ActivityIndicator size="large" color={theme.textColor} />
      {splash.subtitulo ? (
        <Text style={[styles.subtitle, { color: theme.textColor }]}>
          {splash.subtitulo}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logo: { width: 150, height: 150, marginBottom: 20 },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  subtitle: { fontSize: 18, fontStyle: 'italic', marginTop: 10, textAlign: 'center' },
});

export default SplashScreen;
