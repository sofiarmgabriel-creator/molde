// Search for the app. Spec: components/search/README.md
//   <Search label="Search recipients" placeholder="Name, email or IBAN" value={q} onChangeText={setQ}
//     suggestions={matches.map((p) => ({ key: p.id, label: p.name, hint: p.iban }))} onSelect={(s) => open(s.key)}
//     recent={['Ana Silva']} />
// A ✕ clears it; suggestions show under the field with the typed part in bold; recent searches when it's empty.
import React, { useEffect, useState } from 'react';
import { AccessibilityInfo, Pressable, Text as RNText, View } from 'react-native';
import { IconButton } from './IconButton';
import { Icon, IconName } from './Icon';
import { Input } from './Input';
import { useTheme } from './theme';

export type SearchSuggestion = { key: string; label: string; hint?: string; icon?: IconName };

export function Search({ label, placeholder, value, onChangeText, suggestions, recent = [], onSelect, emptyText }: {
  label: string; placeholder?: string; value: string; onChangeText: (q: string) => void;
  suggestions?: SearchSuggestion[]; recent?: string[]; onSelect?: (s: SearchSuggestion) => void; emptyText?: string;
}) {
  const t = useTheme();
  const [focused, setFocused] = useState(false);
  const q = value.trim();
  const list: SearchSuggestion[] = q ? suggestions ?? [] : recent.map((r) => ({ key: r, label: r, icon: 'clock' as IconName }));
  const open = focused && (q ? suggestions !== undefined : list.length > 0);
  useEffect(() => { if (q && suggestions) AccessibilityInfo.announceForAccessibility(suggestions.length ? `${suggestions.length} results` : 'No results'); }, [q, suggestions?.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const bold = (s: string) => {
    const i = q ? s.toLowerCase().indexOf(q.toLowerCase()) : -1;
    if (i < 0) return s;
    return (<>{s.slice(0, i)}<RNText style={{ fontWeight: '600' }}>{s.slice(i, i + q.length)}</RNText>{s.slice(i + q.length)}</>);
  };

  return (
    <View>
      <Input
        accessibilityLabel={label}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
        leadingIcon="magnifying-glass"
        returnKeyType="search"
        trailing={value ? <IconButton icon="x" label="Clear search" size="sm" onPress={() => onChangeText('')} /> : undefined}
      />
      {open && (
        <View style={{ marginTop: 6, padding: t.space.inline.xs, borderRadius: Math.min(t.radius.card, 20), backgroundColor: t.color.background['surface-raised'], borderWidth: 1, borderColor: t.color.border.subtle, ...t.elevation(3) }}>
          {!q && <RNText style={[t.text('caption'), { color: t.color.text.secondary, padding: t.space.inline.sm }]}>Recent</RNText>}
          {list.length === 0 ? (
            <RNText style={[t.text('body-sm'), { color: t.color.text.secondary, padding: t.space.inline.md }]}>{emptyText ?? `No results for "${q}"`}</RNText>
          ) : list.slice(0, 8).map((s) => (
            <Pressable key={s.key} onPress={() => { onChangeText(s.label); onSelect?.(s); setFocused(false); }} accessibilityRole="button"
              style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: t.space.inline.md, minHeight: t.size['touch-target'], paddingHorizontal: t.space.inline.md, borderRadius: t.radius.small, backgroundColor: pressed ? t.color.background.pressed : 'transparent' })}>
              {s.icon && <Icon name={s.icon} color={t.color.text.secondary} />}
              <RNText style={[t.text('body-md'), { flex: 1, color: t.color.text.primary }]}>{bold(s.label)}</RNText>
              {s.hint && <RNText style={[t.text('body-sm'), { color: t.color.text.secondary }]}>{s.hint}</RNText>}
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}
