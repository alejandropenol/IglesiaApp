import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { StyleSheet, View } from 'react-native';

const GradientBackground = ({ children }) => {
  const { theme } = useTheme();

  // ✅ Si el fondo es blanco, usar un View simple en vez de degradado
  const isWhiteBackground = theme.gradientColors[0] === '#FFFFFF';

  return isWhiteBackground ? (
    <View style={[styles.background, { backgroundColor: theme.mainColor }]}>
      {children}
    </View>
  ) : (
    <LinearGradient colors={theme.gradientColors} style={styles.background}>
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
});

export default GradientBackground;
