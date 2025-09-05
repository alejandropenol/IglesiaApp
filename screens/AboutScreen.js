import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Dimensions, Linking, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import GradientBackground from '../components/GradientBackground';
import Icon from 'react-native-vector-icons/FontAwesome';

const { width } = Dimensions.get('window');

const AboutScreen = () => {
  const { theme } = useTheme();
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://10.0.2.2:3000/about') // ⚠️ en físico cambia localhost -> IP de tu PC
      .then(res => res.json())
      .then(data => {
        setAbout(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('❌ Error cargando About:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <GradientBackground>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={theme.mainColor} />
        </View>
      </GradientBackground>
    );
  }

  if (!about) {
    return (
      <GradientBackground>
        <Text style={{ color: theme.textColor, textAlign: 'center', marginTop: 50 }}>
          No se pudo cargar la información.
        </Text>
      </GradientBackground>
    );
  }

  return (
    <GradientBackground>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: theme.textColor }]}>{about.titulo}</Text>

        {about.imagen_url && (
          <Image source={{ uri: about.imagen_url }} style={styles.image} />
        )}

        <Text style={[styles.description, { color: theme.textColor }]}>
          {about.descripcion}
        </Text>

        <View style={[styles.quoteContainer, { borderColor: theme.mainColor }]}>
          <Text style={[styles.quote, { color: theme.textColor }]}>
            "Donde dos o más se reúnen en mi nombre, allí estoy yo."
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={[styles.sectionTitle, { color: theme.textColor }]}>📬 Contacto</Text>
        <View style={styles.card}>
          <ContactItem icon="phone" text={about.contacto_telefono} onPress={() => Linking.openURL(`tel:${about.contacto_telefono}`)} theme={theme} />
          <ContactItem icon="envelope" text={about.contacto_email} onPress={() => Linking.openURL(`mailto:${about.contacto_email}`)} theme={theme} />
          <ContactItem icon="map-marker" text={about.contacto_direccion} theme={theme} />
          <ContactItem icon="facebook" text="Nuestra Iglesia" onPress={() => Linking.openURL(about.contacto_facebook)} theme={theme} />
          <ContactItem icon="instagram" text="@nuestraiglesia" onPress={() => Linking.openURL(about.contacto_instagram)} theme={theme} />
        </View>

        <Text style={[styles.footerNote, { color: theme.textColor }]}>Con amor y fe 💒</Text>
      </ScrollView>
    </GradientBackground>
  );
};

const ContactItem = ({ icon, text, onPress, theme }) => (
  <TouchableOpacity style={styles.contactItem} onPress={onPress} disabled={!onPress} activeOpacity={0.7}>
    <View style={[styles.iconCircle, { backgroundColor: theme.mainColor }]}>
      <Icon name={icon} size={18} color={theme.textColor} />
    </View>
    <Text style={[styles.contactText, { color: theme.textColor }]}>{text}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  content: { padding: 20, alignItems: 'center', paddingBottom: 50 },
  title: { fontSize: 34, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  image: { width: width * 0.9, height: 240, borderRadius: 20, marginBottom: 20, borderWidth: 2, borderColor: '#ccc' },
  description: { fontSize: 18, textAlign: 'justify', lineHeight: 28, marginBottom: 25 },
  quoteContainer: { padding: 15, borderRadius: 15, borderWidth: 1, marginBottom: 30, width: '100%' },
  quote: { fontSize: 18, fontStyle: 'italic', textAlign: 'center' },
  divider: { height: 1, backgroundColor: '#ccc', width: '80%', marginVertical: 30 },
  sectionTitle: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  card: { backgroundColor: '#f8f8f8', padding: 20, borderRadius: 20, width: '100%' },
  contactItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  iconCircle: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  contactText: { fontSize: 16 },
  footerNote: { marginTop: 40, fontSize: 16, fontStyle: 'italic' }
});

export default AboutScreen;
