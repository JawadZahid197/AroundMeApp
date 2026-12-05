import React from 'react';
import { View, Text, Pressable, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { C, shadow } from './theme';

export const Photo = ({ place, uri, height = 170, style, children }) => (
  <View style={[{ height, backgroundColor: place.tone, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }, style]}>
    <Icon name={place.icon} size={height * 0.4} color={C.brand} style={{ opacity: 0.5 }} />
    <Image source={{ uri: uri || place.photos[0] }} style={StyleSheet.absoluteFill} resizeMode="cover" />
    {children}
  </View>
);

export const Avatar = ({ name, size = 28 }) => (
  <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: C.brandSoft, alignItems: 'center', justifyContent: 'center' }}>
    <Text style={{ color: C.brand, fontWeight: '800', fontSize: size * 0.42 }}>{name[0]}</Text>
  </View>
);

export const Chip = ({ label, active, onPress }) => (
  <Pressable onPress={onPress} style={[s.chip, active && s.chipOn]}>
    <Text style={[s.chipT, active && { color: '#fff' }]}>{label}</Text>
  </Pressable>
);

export const Btn = ({ title, onPress, outline, icon, style }) => (
  <Pressable onPress={onPress} style={({ pressed }) => [s.btn, outline && s.btnO, pressed && { opacity: 0.85 }, style]}>
    {icon && <Icon name={icon} size={19} color={outline ? C.brand : '#fff'} style={{ marginRight: 8 }} />}
    <Text style={[s.btnT, outline && { color: C.brand }]}>{title}</Text>
  </Pressable>
);

export const Field = ({ label, icon, children }) => (
  <View style={{ marginBottom: 16 }}>
    <Text style={s.label}>{label}</Text>
    {children}
  </View>
);

export const Input = React.forwardRef(({ icon, style, multiline, ...p }, ref) => (
  <View style={[s.input, multiline && { alignItems: 'flex-start', paddingTop: 12 }, style]}>
    {icon && <Icon name={icon} size={20} color={C.sub} style={{ marginRight: 10, marginTop: multiline ? 1 : 0 }} />}
    <View style={{ flex: 1 }}>
      {React.createElement(require('react-native').TextInput, { ref, multiline, placeholderTextColor: '#9AA9A6',
        style: [{ fontSize: 15, color: C.ink, paddingVertical: 12 }, multiline && { height: 96, textAlignVertical: 'top', paddingTop: 0 }], ...p })}
    </View>
  </View>
));

export const IconBtn = ({ name, color = C.ink, onPress, style }) => (
  <Pressable onPress={onPress} hitSlop={8} style={[s.iconBtn, style]}>
    <Icon name={name} size={21} color={color} />
  </Pressable>
);

export const PlaceCard = ({ place, onPress, onLike, onSave }) => (
  <Pressable onPress={onPress} style={({ pressed }) => [s.card, shadow, pressed && { transform: [{ scale: 0.99 }] }]}>
    <Photo place={place} height={176}>
      <View style={s.pill}><Text style={s.pillT}>{place.category}</Text></View>
      <IconBtn style={s.save} name={place.saved ? 'bookmark' : 'bookmark-outline'} color={C.brand} onPress={onSave} />
    </Photo>
    <View style={{ padding: 14 }}>
      <Text style={s.name} numberOfLines={1}>{place.name}</Text>
      <View style={s.locRow}>
        <Icon name="map-marker-outline" size={15} color={C.sub} />
        <Text style={s.loc}>{place.location}  ·  {place.distance}</Text>
      </View>
      <View style={s.foot}>
        <View style={s.locRow}><Avatar name={place.owner} size={24} /><Text style={s.owner}>{place.owner}</Text></View>
        <View style={s.locRow}>
          <Pressable onPress={onLike} hitSlop={8} style={s.locRow}>
            <Icon name={place.liked ? 'heart' : 'heart-outline'} size={20} color={C.heart} />
            <Text style={s.count}>{place.likes}</Text>
          </Pressable>
          <Icon name="comment-outline" size={18} color={C.sub} style={{ marginLeft: 14 }} />
          <Text style={s.count}>{place.comments}</Text>
        </View>
      </View>
    </View>
  </Pressable>
);

export const Message = ({ icon, text, action, onAction, loading }) => (
  <View style={s.msg}>
    {loading ? <ActivityIndicator size="large" color={C.brand} /> : <Icon name={icon} size={44} color="#9AB0AB" />}
    <Text style={s.msgT}>{text}</Text>
    {action && <Btn title={action} onPress={onAction} style={{ marginTop: 16 }} />}
  </View>
);

const s = StyleSheet.create({
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 22, backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, marginRight: 8 },
  chipOn: { backgroundColor: C.brand, borderColor: C.brand },
  chipT: { color: C.ink, fontWeight: '700', fontSize: 13 },
  btn: { flexDirection: 'row', backgroundColor: C.brand, paddingVertical: 15, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  btnO: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.brand },
  btnT: { color: '#fff', fontWeight: '800', fontSize: 15 },
  label: { fontSize: 13, fontWeight: '800', color: C.ink, marginBottom: 8 },
  input: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, borderRadius: 14, paddingHorizontal: 14 },
  iconBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.95)', alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: C.card, borderRadius: 20, overflow: 'hidden', marginBottom: 18 },
  pill: { position: 'absolute', left: 12, top: 12, backgroundColor: 'rgba(9,61,54,0.85)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 12 },
  pillT: { color: '#fff', fontWeight: '700', fontSize: 12 },
  save: { position: 'absolute', right: 12, top: 12 },
  name: { fontSize: 18, fontWeight: '800', color: C.ink },
  locRow: { flexDirection: 'row', alignItems: 'center' },
  loc: { color: C.sub, fontSize: 13, marginLeft: 4, marginTop: 1 },
  foot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, paddingTop: 12, borderTopWidth: 1, borderTopColor: C.line },
  owner: { marginLeft: 8, color: C.ink, fontWeight: '600', fontSize: 13 },
  count: { marginLeft: 4, color: C.ink, fontWeight: '700', fontSize: 14 },
  msg: { alignItems: 'center', padding: 40 },
  msgT: { color: C.sub, textAlign: 'center', marginTop: 12, fontSize: 15, lineHeight: 22 },
});
