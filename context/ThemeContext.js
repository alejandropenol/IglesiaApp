import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // 🎨 Tema blanco con colores de texto configurados
  const defaultTheme = {
    mainColor: '#FFFFFF',//color para el footer
    gradientColors: ['#FFFFFF', '#F5F5F5'],//degradados 
    textColor: '#222222',         // Texto principal oscuro
    secondaryTextColor: '#555555' // Texto secundario gris
  };

  const [theme, setTheme] = useState(defaultTheme);

  useEffect(() => {
    const initTheme = async () => {
      try {
        // 🔥 Sobrescribe siempre con el tema blanco definido en código
        await AsyncStorage.setItem('userTheme', JSON.stringify(defaultTheme));
        setTheme(defaultTheme);
      } catch (error) {
        console.error('Error inicializando el tema', error);
      }
    };
    initTheme();
  }, []);

  const changeTheme = async (newTheme) => {
    const updatedTheme = { ...theme, ...newTheme };
    setTheme(updatedTheme);
    try {
      await AsyncStorage.setItem('userTheme', JSON.stringify(updatedTheme));
    } catch (error) {
      console.error('Error guardando el tema', error);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
