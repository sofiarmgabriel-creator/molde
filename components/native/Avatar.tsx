// Avatar for the app. Spec: components/avatar/README.md
//   <Avatar name="Ana Silva" src="https://…/ana.jpg" />      photo, falls back to initials if it fails
//   <Avatar name="Lisbon Bank" shape="square" />              organizations
//   <Avatar name="Rui Costa" status="online" />
//   <AvatarGroup names={['Ana Silva', 'Rui Costa', 'Marta Lopes', 'Jo Kim', 'Sam Reis']} max={4} />
// Set decorative when the name is written right next to it, so it isn't read twice.
import React, { useState } from 'react';
import { Image, Text as RNText, View } from 'react-native';
import { Icon } from './Icon';
import { useTheme, Theme } from './theme';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarProps = {
  name?: string;
  src?: string;
  size?: AvatarSize;
  shape?: 'circle' | 'square';
  status?: 'online' | 'busy' | 'away' | 'offline';
  decorative?: boolean;
};

export const initials = (name: string) => {
  const w = name.trim().split(/\s+/).filter(Boolean);
  return ((w[0]?.[0] ?? '') + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase();
};

function tint(t: Theme, name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + (ch.codePointAt(0) ?? 0)) >>> 0;
  const b = t.color.background, x = t.color.text;
  return [
    { bg: b['primary-subtle'], fg: x['on-primary-subtle'] },
    { bg: b['accent-subtle'], fg: x['on-accent-subtle'] },
    { bg: b['success-subtle'], fg: x.success },
    { bg: b['info-subtle'], fg: x.info },
    { bg: b['warning-subtle'], fg: x.warning },
  ][h % 5]; // same order as the web, so a person gets the same color everywhere
}

export function Avatar({ name, src, size = 'md', shape = 'circle', status, decorative }: AvatarProps) {
  const t = useTheme();
  const [failed, setFailed] = useState(false);
  const s = t.size.avatar[size];
  const c = name ? tint(t, name) : { bg: t.color.background['primary-subtle'], fg: t.color.text['on-primary-subtle'] };
  const radius = shape === 'square' ? Math.min(t.radius.card, s * 0.3) : s / 2;
  const dot = Math.max(s * 0.28, t.size.icon.sm / 2);
  const statusColor = { online: t.color.background.success, busy: t.color.background.error, away: t.color.background.warning, offline: t.color.border.strong };
  const label = [name, status].filter(Boolean).join(', ');

  return (
    <View
      accessible={!decorative}
      accessibilityRole={decorative ? undefined : 'image'}
      accessibilityLabel={decorative ? undefined : label || 'Person'}
      importantForAccessibility={decorative ? 'no-hide-descendants' : 'auto'}
      style={{ width: s, height: s }}
    >
      <View style={{ width: s, height: s, borderRadius: radius, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        {src && !failed ? (
          <Image source={{ uri: src }} onError={() => setFailed(true)} style={{ width: s, height: s }} />
        ) : name ? (
          <RNText style={{ color: c.fg, fontFamily: t.text('label').fontFamily, fontWeight: '600', fontSize: s * 0.4 }}>{initials(name)}</RNText>
        ) : (
          <Icon name="user" color={c.fg} size={s <= 32 ? 'sm' : s <= 40 ? 'md' : 'lg'} />
        )}
      </View>
      {status && (
        <View style={{
          position: 'absolute', right: -2, bottom: -2, width: dot + 4, height: dot + 4, borderRadius: (dot + 4) / 2,
          backgroundColor: statusColor[status], borderWidth: t.borderWidth['2'], borderColor: t.color.background.page,
        }} />
      )}
    </View>
  );
}

export function AvatarGroup({ names, size = 'sm', max = 4 }: { names: string[]; size?: AvatarSize; max?: number }) {
  const t = useTheme();
  const s = t.size.avatar[size];
  const shown = names.slice(0, max);
  const more = names.length - shown.length;
  const ring = { borderWidth: t.borderWidth['2'], borderColor: t.color.background.page, borderRadius: s / 2 + 2 };
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={`${shown.join(', ')}${more ? ` and ${more} more` : ''}`} style={{ flexDirection: 'row' }}>
      {shown.map((n, i) => (
        <View key={n + i} style={[ring, { marginLeft: i ? -s * 0.25 : 0 }]}><Avatar name={n} size={size} decorative /></View>
      ))}
      {more > 0 && (
        <View style={[ring, { marginLeft: -s * 0.25 }]}>
          <View style={{ width: s, height: s, borderRadius: s / 2, backgroundColor: t.color.background.subtle, alignItems: 'center', justifyContent: 'center' }}>
            <RNText style={{ color: t.color.text.primary, fontWeight: '600', fontSize: s * 0.34 }}>+{more}</RNText>
          </View>
        </View>
      )}
    </View>
  );
}
