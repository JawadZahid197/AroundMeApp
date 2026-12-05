import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { C } from '../theme';
import { CATEGORIES } from '../data';
import { Btn, Chip, Field, Input } from '../components';

export default function AddPlace({ navigation }) {
  const [cat, setCat] = useState('Cafe');
  const [desc, setDesc] = useState('');
  const [located, setLocated] = useState(false);
  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
      <Text style={s.intro}>Tell others about a place worth visiting.</Text>
      <Field label="Place name"><Input icon="map-marker-outline" placeholder="e.g. Quiet Corner Cafe" /></Field>
      <Field label="Short description">
        <Input multiline placeholder="What makes this place worth visiting?" value={desc} onChangeText={setDesc} maxLength={200} />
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
      <Btn title="Post" icon="send" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}
const s = StyleSheet.create({
  intro: { color: C.sub, fontSize: 15, marginBottom: 20 },
  count: { color: C.sub, fontSize: 12, marginTop: 6, textAlign: 'right' },
  photo: { flex: 1, height: 96, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#A9C9C1', backgroundColor: C.brandSoft, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  photoT: { color: C.brand, fontWeight: '700', fontSize: 12, marginTop: 4 },
});
