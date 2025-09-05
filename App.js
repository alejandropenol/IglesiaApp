import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ThemeProvider } from './context/ThemeContext';
import { View } from 'react-native';

import HomeScreen from './screens/HomeScreen';
import MessagesScreen from './screens/MessagesScreen';
import EventsScreen from './screens/EventsScreen';
import DonationsScreen from './screens/DonationsScreen';
import AboutScreen from './screens/AboutScreen';
import SettingsScreen from './screens/SettingsScreen';
import SplashScreen from './screens/SplashScreen';
import VideosScreen from './screens/VideosScreen'; // 👈 nuevo import
import GradientBackground from './components/GradientBackground';
import Footer from './components/Footer';

const Stack = createNativeStackNavigator();

function ScreenWithLayout({ Component, navigation, route }) {
  return (
    <GradientBackground>
      <View style={{ flex: 1 }}>
        <Component navigation={navigation} route={route} />
        {/* Mostrar footer solo si no estamos en Splash o Settings */}
        {route.name !== 'Splash' && route.name !== 'Settings' && <Footer navigation={navigation} />}
      </View>
    </GradientBackground>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="About" component={AboutScreen} /> 
          
          <Stack.Screen name="Home">
            {(props) => <ScreenWithLayout Component={HomeScreen} {...props} />}
          </Stack.Screen>
          <Stack.Screen name="Messages">
            {(props) => <ScreenWithLayout Component={MessagesScreen} {...props} />}
          </Stack.Screen>
          <Stack.Screen name="Videos"> 
            {(props) => <ScreenWithLayout Component={VideosScreen} {...props} />}
          </Stack.Screen>
          <Stack.Screen name="Events">
            {(props) => <ScreenWithLayout Component={EventsScreen} {...props} />}
          </Stack.Screen>
          <Stack.Screen name="Donations">
            {(props) => <ScreenWithLayout Component={DonationsScreen} {...props} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}
