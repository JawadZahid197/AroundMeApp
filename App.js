import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { C } from './src/theme';
import { PLACES } from './src/data';
import Auth from './src/screens/Auth';
import Home from './src/screens/Home';
import AddPlace from './src/screens/AddPlace';
import Details from './src/screens/Details';
import Profile from './src/screens/Profile';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function App() {
  const [user, setUser] = useState(false);
  const [places, setPlaces] = useState(PLACES);
  // Local-only toggle for the static demo; replaced by Supabase queries later.
  const toggle = (id, key) => setPlaces(ps => ps.map(p => p.id !== id ? p :
    key === 'liked' ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : { ...p, saved: !p.saved }));
  const addPlace = p => setPlaces(ps => [p, ...ps]);

  const Tabs = () => (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false, tabBarActiveTintColor: C.brand, tabBarInactiveTintColor: '#8DA09C',
      tabBarLabelStyle: { fontWeight: '700', fontSize: 12 },
      tabBarStyle: { height: 62, paddingTop: 6, borderTopColor: C.line },
      tabBarIcon: ({ color, focused }) => <Icon name={route.name === 'Home' ? (focused ? 'compass' : 'compass-outline') : (focused ? 'account' : 'account-outline')} size={26} color={color} />,
    })}>
      <Tab.Screen name="Home">{p => <Home {...p} places={places} toggle={toggle} />}</Tab.Screen>
      <Tab.Screen name="Profile">{p => <Profile {...p} places={places} toggle={toggle} onLogout={() => setUser(false)} />}</Tab.Screen>
    </Tab.Navigator>
  );

  return (
    <NavigationContainer>
      <StatusBar style={user ? 'dark' : 'light'} />
      {!user ? <Auth onLogin={() => setUser(true)} /> : (
        <Stack.Navigator screenOptions={{ headerTintColor: C.ink, headerShadowVisible: false, headerStyle: { backgroundColor: C.bg }, headerTitleStyle: { fontWeight: '800' } }}>
          <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
          <Stack.Screen name="AddPlace" options={{ title: 'Add a place' }}>{p => <AddPlace {...p} onPost={addPlace} />}</Stack.Screen>
          <Stack.Screen name="Details" options={{ headerShown: false }}>{p => <Details {...p} places={places} toggle={toggle} />}</Stack.Screen>
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}
