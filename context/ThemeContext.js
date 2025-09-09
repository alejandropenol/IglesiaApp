import React, { createContext, useState, useContext, useEffect } from 'react';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();
const STORAGE_KEY = 'userTheme';

// ⚠️ Cambia esta URL según tu backend
const API_BASE = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

const defaultTheme = {
  mainColor: '#FFFFFF',
  gradientColors: ['#FFFFFF', '#F5F5F5'],
  textColor: '#222222',
  secondaryTextColor: '#555555'
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const load = async () => {
      // 1) intentar cargar desde backend
      try {
        const res = await fetch(`${API_BASE}/theme`);
        if (res.ok) {
          const data = await res.json();
          if (data) {
            const dbTheme = {
              mainColor: data.mainColor,
              gradientColors: [data.gradientStart, data.gradientEnd],
              textColor: data.textColor,
              secondaryTextColor: data.secondaryTextColor
            };
            setTheme(dbTheme);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(dbTheme));
            return;
          }
        }
      } catch (err) {
        console.warn('⚠️ No se pudo cargar tema desde backend:', err.message);
      }

      // 2) fallback: cargar desde AsyncStorage
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          setTheme(JSON.parse(saved));
          return;
        }
      } catch (err) {
        console.warn('⚠️ Error leyendo AsyncStorage:', err.message);
      }

      // 3) si falla todo → usar el default
      setTheme(defaultTheme);
    };

    load();
  }, []);

  const changeTheme = async (newTheme) => {
    const updatedTheme = { ...theme, ...newTheme };
    setTheme(updatedTheme);

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTheme));
    } catch (err) {
      console.warn('⚠️ Error guardando tema local:', err.message);
    }

    try {
      const body = {
        mainColor: updatedTheme.mainColor,
        gradientStart: updatedTheme.gradientColors[0],
        gradientEnd: updatedTheme.gradientColors[1],
        textColor: updatedTheme.textColor,
        secondaryTextColor: updatedTheme.secondaryTextColor
      };
      await fetch(`${API_BASE}/theme`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
    } catch (err) {
      console.warn('⚠️ No se pudo subir el tema al backend:', err.message);
    }
  };

  if (!theme) return null; // loader si aún no está listo

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
