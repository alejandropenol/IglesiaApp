import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import GradientBackground from '../components/GradientBackground';
import { useTheme } from '../context/ThemeContext';

const SettingsScreen = () => {
  const { theme } = useTheme();

  return (
    <GradientBackground>
      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.textColor }]}>
          Ajustes de tema deshabilitados.
        </Text>
        <Text style={[styles.subtitle, { color: theme.secondaryTextColor }]}>
          El color de la aplicación ahora solo puede ser modificado por el administrador.
        </Text>
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default SettingsScreen;
