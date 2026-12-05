import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { C, shadow } from '../theme';
import { CATEGORIES, USER } from '../data';
import { PlaceCard, Chip, Message, Input, Avatar } from '../components';

export default function Home({ navigation, places, toggle }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1000); return () => clearTimeout(t); }, []);
  const list = places.filter(p =>
    (cat === 'All' || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase()));

  const header = (
    <View>
      <View style={s.top}>
        <View>
          <Text style={s.hi}>Hello, {USER.name.split(' ')[0]}</Text>
          <Text style={s.title}>Discover places{'\n'}around you</Text>
        </View>
        <Avatar name={USER.name} size={46} />
      </View>
      <Input icon="magnify" placeholder="Search by place name" value={q} onChangeText={setQ} style={[{ marginTop: 16 }, shadow]} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 14, marginBottom: 6 }}>
        {CATEGORIES.map(c => <Chip key={c} label={c} active={cat === c} onPress={() => setCat(c)} />)}
      </ScrollView>
      <View style={s.sec}>
        <Text style={s.secT}>Latest places</Text>
        {!loading && <Text style={s.secC}>{list.length} found</Text>}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={['top']}>
      <FlatList
        data={loading ? [] : list}
        keyExtractor={p => p.id}
        ListHeaderComponent={header}
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 110, paddingTop: 10 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={loading
          ? <Message loading text="Loading places..." />
          : <Message icon="map-search-outline" text="No places match your search." />}
        renderItem={({ item }) => (
          <PlaceCard place={item}
            onPress={() => navigation.navigate('Details', { id: item.id })}
            onLike={() => toggle(item.id, 'liked')}
            onSave={() => toggle(item.id, 'saved')} />
        )}
      />
      <Pressable style={[s.fab, shadow]} onPress={() => navigation.navigate('AddPlace')}>
        <Icon name="plus" size={26} color={C.brandDark} />
        <Text style={s.fabT}>Add place</Text>
      </Pressable>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  hi: { color: C.sub, fontSize: 14, fontWeight: '600' },
  title: { fontSize: 28, fontWeight: '900', color: C.ink, marginTop: 2, lineHeight: 34 },
  sec: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 16, marginBottom: 12 },
  secT: { fontSize: 18, fontWeight: '800', color: C.ink },
  secC: { color: C.sub, fontSize: 13 },
  fab: { position: 'absolute', right: 20, bottom: 22, flexDirection: 'row', alignItems: 'center', backgroundColor: C.sun, paddingVertical: 14, paddingLeft: 14, paddingRight: 20, borderRadius: 30 },
  fabT: { color: C.brandDark, fontWeight: '800', fontSize: 15, marginLeft: 4 },
});
