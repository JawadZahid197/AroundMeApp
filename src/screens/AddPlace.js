import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { C } from '../theme';
import { CATEGORIES, USER } from '../data';
import { Btn, Chip, Field, Input } from '../components';

const ICONS = { 'Study spot': 'book-open-variant', Cafe: 'coffee', Park: 'tree', Food: 'food', Hangout: 'sofa' };
const TONES = { 'Study spot': '#CFE3DC', Cafe: '#F6E3B8', Park: '#D5E8C8', Food: '#F4D3C7', Hangout: '#D6D9F0' };

export default function AddPlace({ navigation, onPost }) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [cat, setCat] = useState('Cafe');
  const [located, setLocated] = useState(false);
  const [error, setError] = useState('');

  const post = () => {
    if (!name.trim()) return setError('Please enter the place name.');
    if (desc.trim().length < 10) return setError('Please write a description of at least 10 characters.');
    const id = 'p' + Date.now();
    onPost({
      id, name: name.trim(), category: cat, description: desc.trim(),
      tone: TONES[cat], icon: ICONS[cat],
      location: located ? 'Gulberg III, Lahore' : 'Lahore', distance: '0.5 km',
      likes: 0, comments: 0, liked: false, saved: false, owner: USER.name, mine: true,
      photos: [1, 2, 3].map(n => `https://picsum.photos/seed/${id}${n}/800/600`),
    });
    navigation.goBack();
  };

  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
      <Text style={s.intro}>Tell others about a place worth visiting.</Text>
      <Field label="Place name">
        <Input icon="map-marker-outline" placeholder="e.g. Quiet Corner Cafe" value={name} onChangeText={t => { setName(t); setError(''); }} />
      </Field>
      <Field label="Short description">
        <Input multiline placeholder="What makes this place worth visiting?" value={desc} onChangeText={t => { setDesc(t); setError(''); }} maxLength={200} />
        <Text style={s.count}>{desc.length}/200</Text>
      </Field>
      <Field label="Category">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {CATEGORIES.slice(1).map(c => <View key={c} style={{ marginBottom: 8 }}><Chip label={c} active={cat === c} onPress={() => setCat(c)} /></View>)}
        </View>
      </Field>
      <Field label="Photos (up to 3)">
        <View style={{ flexDirection: 'row' }}>
          {[0, 1, 2].map(i => (
            <View key={i} style={s.photo}>
              <Icon name="camera-plus-outline" size={26} color={C.brand} />
              <Text style={s.photoT}>{i === 0 ? 'Cover' : 'Add'}</Text>
            </View>
          ))}
        </View>
      </Field>
      <Field label="Location">
        <Btn outline icon={located ? 'check-circle' : 'crosshairs-gps'} title={located ? 'Location added' : 'Use my current location'} onPress={() => setLocated(true)} />
        {located && <Text style={s.count}>Gulberg III, Lahore (dummy location)</Text>}
      </Field>
      {!!error && (
        <View style={s.err}><Icon name="alert-circle-outline" size={18} color="#B3261E" /><Text style={s.errT}>{error}</Text></View>
      )}
      <Btn title="Post" icon="send" onPress={post} />
    </ScrollView>
  );
}
const s = StyleSheet.create({
  intro: { color: C.sub, fontSize: 15, marginBottom: 20 },
  count: { color: C.sub, fontSize: 12, marginTop: 6, textAlign: 'right' },
  photo: { flex: 1, height: 96, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#A9C9C1', backgroundColor: C.brandSoft, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  photoT: { color: C.brand, fontWeight: '700', fontSize: 12, marginTop: 4 },
  err: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCE8E6', padding: 12, borderRadius: 12, marginBottom: 14 },
  errT: { color: '#B3261E', marginLeft: 8, flex: 1, fontWeight: '600' },
});
