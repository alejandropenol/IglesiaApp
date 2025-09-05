import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5, AntDesign } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '@react-navigation/native';

const Footer = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();

  return (
    <View style={[styles.footer, { backgroundColor: theme.mainColor }]}>
      {/* Home */}
      <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('Home')}>
        <AntDesign name="home" size={24} color={theme.textColor} />
        <Text style={[styles.footerText, { color: theme.textColor }]}>Inicio</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('Messages')}>
         <Ionicons name="megaphone-outline" size={24} color={theme.textColor} />
         <Text style={[styles.footerText, { color: theme.textColor }]}>Anuncios</Text>
      </TouchableOpacity>
      
      {/* Videos */}
      <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('Videos')}>
        <Ionicons name="videocam" size={24} color={theme.textColor} />
        <Text style={[styles.footerText, { color: theme.textColor }]}>Videos</Text>
      </TouchableOpacity>

      {/* Eventos */}
      <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('Events')}>
        <MaterialIcons name="event" size={24} color={theme.textColor} />
        <Text style={[styles.footerText, { color: theme.textColor }]}>Eventos</Text>
      </TouchableOpacity>

      {/* Donaciones */}
      <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('Donations')}>
        <FontAwesome5 name="donate" size={24} color={theme.textColor} />
        <Text style={[styles.footerText, { color: theme.textColor }]}>Donaciones</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  footerItem: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    marginTop: 4,
  },
});

export default Footer;
