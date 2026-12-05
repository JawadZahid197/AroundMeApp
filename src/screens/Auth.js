import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C } from '../theme';
import { Btn, Field, Input } from '../components';

export default function Auth({ onLogin }) {
  const [register, setRegister] = useState(false);
  const [show, setShow] = useState(false);
  return (
    <View style={{ flex: 1, backgroundColor: C.brandDark }}>
      <SafeAreaView edges={['top']} style={s.hero}>
        <View style={s.logo}><Icon name="map-marker-radius" size={36} color={C.brandDark} /></View>
        <Text style={s.brand}>AroundMe</Text>
        <Text style={s.tag}>Share the places you love.{'\n'}Find the ones others recommend.</Text>
      </SafeAreaView>
      <View style={s.sheet}>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Text style={s.h}>{register ? 'Create your account' : 'Welcome back'}</Text>
          <Text style={s.sub}>{register ? 'It takes less than a minute.' : 'Log in to see new places near you.'}</Text>
          {register && <Field label="Name"><Input icon="account-outline" placeholder="Your full name" /></Field>}
          <Field label="Email"><Input icon="email-outline" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" /></Field>
          <Field label="Password">
            <Input icon="lock-outline" placeholder="At least 6 characters" secureTextEntry={!show} />
          </Field>
          <Pressable onPress={() => setShow(!show)} style={{ marginTop: -6, marginBottom: 16 }}>
            <Text style={s.link}>{show ? 'Hide password' : 'Show password'}</Text>
          </Pressable>
          <Btn title={register ? 'Register' : 'Log in'} onPress={onLogin} />
          <Pressable onPress={() => setRegister(!register)} style={{ marginTop: 20, marginBottom: 20 }}>
            <Text style={s.switch}>{register ? 'Already have an account? ' : 'New here? '}
              <Text style={s.link}>{register ? 'Log in' : 'Register'}</Text></Text>
          </Pressable>
        </ScrollView>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  hero: { paddingHorizontal: 28, paddingTop: 24, paddingBottom: 34 },
  logo: { width: 62, height: 62, borderRadius: 20, backgroundColor: C.sun, alignItems: 'center', justifyContent: 'center' },
  brand: { color: '#fff', fontSize: 36, fontWeight: '900', marginTop: 16 },
  tag: { color: '#B8D6CF', fontSize: 15, lineHeight: 22, marginTop: 6 },
  sheet: { flex: 1, backgroundColor: C.bg, borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 26, paddingTop: 30 },
  h: { fontSize: 24, fontWeight: '900', color: C.ink },
  sub: { color: C.sub, marginTop: 4, marginBottom: 22 },
  link: { color: C.brand, fontWeight: '800' },
  switch: { textAlign: 'center', color: C.sub },
});
