import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { C, shadow } from '../theme';
import { COMMENTS } from '../data';
import { Photo, Avatar, IconBtn, Input, Btn } from '../components';

export default function Details({ route, navigation, places, toggle }) {
  const place = places.find(p => p.id === route.params.id);
  const insets = useSafeAreaInsets();
  const [comments, setComments] = useState(COMMENTS);
  const [text, setText] = useState('');
  const send = () => {
    if (!text.trim()) return;
    setComments([...comments, { id: String(Date.now()), user: 'You', time: 'Just now', text: text.trim() }]);
    setText('');
  };
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Photo place={place} height={290}>
          <View style={[s.bar, { top: insets.top + 8 }]}>
            <IconBtn name="arrow-left" onPress={() => navigation.goBack()} />
            <IconBtn name={place.saved ? 'bookmark' : 'bookmark-outline'} color={C.brand} onPress={() => toggle(place.id, 'saved')} />
          </View>
        </Photo>
        <View style={s.body}>
          <View style={s.pill}><Text style={s.pillT}>{place.category}</Text></View>
          <Text style={s.name}>{place.name}</Text>
          <View style={s.row}><Icon name="map-marker" size={17} color={C.brand} /><Text style={s.meta}>{place.location}  ·  {place.distance} away</Text></View>

          <View style={[s.owner, shadow]}>
            <Avatar name={place.owner} size={40} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={s.ownerN}>{place.owner}</Text><Text style={s.meta}>Shared this place</Text>
            </View>
            <Pressable onPress={() => toggle(place.id, 'liked')} style={[s.like, place.liked && { backgroundColor: '#FCE6E9' }]}>
              <Icon name={place.liked ? 'heart' : 'heart-outline'} size={20} color={C.heart} />
              <Text style={s.likeT}>{place.likes}</Text>
            </Pressable>
          </View>

          <Text style={s.h}>About</Text>
          <Text style={s.desc}>{place.description}</Text>

          <Text style={s.h}>Photos</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {place.photos.map((u, i) => <Photo key={i} place={place} uri={u} height={96} style={s.thumb} />)}
          </ScrollView>

          <Text style={s.h}>Location</Text>
          <View style={s.map}>
            <Icon name="map-marker" size={36} color={C.heart} />
            <Text style={s.mapT}>{place.location}</Text>
            <Text style={s.meta}>Map preview (added with the location feature)</Text>
          </View>

          <Text style={s.h}>Comments ({comments.length})</Text>
          {comments.map(c => (
            <View key={c.id} style={s.comment}>
              <Avatar name={c.user} size={34} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={s.cU}>{c.user}<Text style={s.cT}>   {c.time}</Text></Text>
                <Text style={s.cX}>{c.text}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={[s.compose, { paddingBottom: insets.bottom + 10 }]}>
        <Input placeholder="Write a comment" value={text} onChangeText={setText} style={{ flex: 1, marginRight: 10 }} />
        <Btn title="Send" onPress={send} style={{ paddingVertical: 13 }} />
      </View>
    </KeyboardAvoidingView>
  );
}
const s = StyleSheet.create({
  bar: { position: 'absolute', left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between' },
  body: { marginTop: -26, backgroundColor: C.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 20 },
  pill: { alignSelf: 'flex-start', backgroundColor: C.brandSoft, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 12 },
  pillT: { color: C.brand, fontWeight: '800', fontSize: 12 },
  name: { fontSize: 26, fontWeight: '900', color: C.ink, marginTop: 10 },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  meta: { color: C.sub, fontSize: 13, marginLeft: 4 },
  owner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 14, marginTop: 18 },
  ownerN: { fontWeight: '800', color: C.ink, marginLeft: 4 },
  like: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.bg, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20 },
  likeT: { marginLeft: 6, fontWeight: '800', color: C.ink },
  h: { fontSize: 18, fontWeight: '800', color: C.ink, marginTop: 24, marginBottom: 10 },
  desc: { fontSize: 15, lineHeight: 24, color: '#2E4743' },
  thumb: { width: 140, borderRadius: 14, marginRight: 10 },
  map: { height: 130, borderRadius: 18, backgroundColor: C.brandSoft, alignItems: 'center', justifyContent: 'center' },
  mapT: { color: C.ink, fontWeight: '800', marginTop: 4 },
  comment: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 14, padding: 12, marginBottom: 10 },
  cU: { fontWeight: '800', color: C.ink, fontSize: 13 },
  cT: { color: C.sub, fontWeight: '400', fontSize: 12 },
  cX: { color: '#2E4743', marginTop: 3, lineHeight: 20 },
  compose: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: C.line },
});
