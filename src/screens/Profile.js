import React, { useState } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, shadow } from '../theme';
import { USER } from '../data';
import { PlaceCard, Btn, Message } from '../components';

export default function Profile({ navigation, places, toggle, onLogout }) {
  const [tab, setTab] = useState('mine');
  const mine = places.filter(p => p.mine);
  const saved = places.filter(p => p.saved);
  const list = tab === 'mine' ? mine : saved;
  const totalLikes = mine.reduce((n, p) => n + p.likes, 0);
  const Stat = ({ n, l }) => <View style={{ flex: 1, alignItems: 'center' }}><Text style={s.sn}>{n}</Text><Text style={s.sl}>{l}</Text></View>;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <View style={[s.head, shadow]}>
          <View style={s.avatar}><Text style={s.initial}>{USER.name[0]}</Text></View>
          <Text style={s.name}>{USER.name}</Text>
          <Text style={s.email}>{USER.email}</Text>
          <View style={s.stats}><Stat n={mine.length} l="Posted" /><Stat n={saved.length} l="Saved" /><Stat n={totalLikes} l="Likes received" /></View>
        </View>

        <View style={s.seg}>
          {[['mine', 'My places'], ['saved', 'Saved']].map(([k, label]) => (
            <Pressable key={k} onPress={() => setTab(k)} style={[s.segB, tab === k && s.segOn]}>
              <Text style={[s.segT, tab === k && { color: '#fff' }]}>{label}</Text>
            </Pressable>
          ))}
        </View>

        {list.length === 0
          ? <Message icon="bookmark-outline" text={tab === 'mine' ? 'You have not posted any places yet.' : 'Tap the bookmark on a place to save it here.'} />
          : list.map(p => <PlaceCard key={p.id} place={p}
              onPress={() => navigation.navigate('Details', { id: p.id })}
              onLike={() => toggle(p.id, 'liked')} onSave={() => toggle(p.id, 'saved')} />)}
        <Btn outline icon="logout" title="Log out" onPress={onLogout} style={{ marginTop: 8 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  head: { backgroundColor: '#fff', borderRadius: 24, alignItems: 'center', padding: 22 },
  avatar: { width: 76, height: 76, borderRadius: 38, backgroundColor: C.brand, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: C.sun },
  initial: { color: '#fff', fontSize: 32, fontWeight: '900' },
  name: { fontSize: 22, fontWeight: '900', color: C.ink, marginTop: 12 },
  email: { color: C.sub, marginTop: 2 },
  stats: { flexDirection: 'row', marginTop: 20, paddingTop: 16, borderTopWidth: 1, borderTopColor: C.line, width: '100%' },
  sn: { fontSize: 22, fontWeight: '900', color: C.brand },
  sl: { color: C.sub, fontSize: 12, marginTop: 2 },
  seg: { flexDirection: 'row', backgroundColor: '#E5ECE9', borderRadius: 14, padding: 4, marginVertical: 20 },
  segB: { flex: 1, paddingVertical: 10, borderRadius: 11, alignItems: 'center' },
  segOn: { backgroundColor: C.brand },
  segT: { fontWeight: '800', color: C.sub },
});
