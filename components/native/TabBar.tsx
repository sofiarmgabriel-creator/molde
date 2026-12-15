// Tab bar for the app. Spec: components/tab-bar/README.md
//   <TabBar value={tab} onChange={setTab} items={[
//     { key: 'home', label: 'Home', icon: 'house' }, { key: 'activity', label: 'Activity', icon: 'list', count: 3 },
//     { key: 'cards', label: 'Cards', icon: 'credit-card' }, { key: 'settings', label: 'Settings', icon: 'gear' }]} />
// The current section gets a pill that grows in behind a filled icon.
import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, Text as RNText, View } from 'react-native';
import { Icon, IconName } from './Icon';
import { useTheme } from './theme';

export type TabBarItem<K extends string> = { key: K; label: string; icon: IconName; count?: number };

function Item<K extends string>({ item, on, onPress }: { item: TabBarItem<K>; on: boolean; onPress: () => void }) {
  const t = useTheme();
  const pill = useRef(new Animated.Value(on ? 1 : 0)).current;
  useEffect(() => {
    if (t.reduceMotion) pill.setValue(on ? 1 : 0);
    else Animated.spring(pill, { toValue: on ? 1 : 0, ...t.motion.feedback, useNativeDriver: true }).start();
  }, [on]); // eslint-disable-line react-hooks/exhaustive-deps
  const color = on ? t.color.text.primary : t.color.text.secondary;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: on }}
      accessibilityLabel={item.count ? `${item.label}, ${item.count} new` : item.label}
      style={{ flex: 1, alignItems: 'center', gap: 2, minHeight: t.size['touch-target'], paddingVertical: 4 }}
    >
      <View style={{ width: 56, height: 30, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View style={{ position: 'absolute', inset: 0, borderRadius: 15, backgroundColor: t.color.background['primary-subtle'], opacity: pill, transform: [{ scaleX: pill }] }} />
        <Icon name={item.icon} size="lg" weight={on ? 'filled' : 'outline'} color={on ? t.color.text['on-primary-subtle'] : t.color.text.secondary} />
        {item.count ? (
          <View style={{ position: 'absolute', top: -4, right: 6, minWidth: 18, height: 18, paddingHorizontal: 4, borderRadius: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: t.color.background.error, borderWidth: 2, borderColor: t.color.background.surface }}>
            <RNText style={[t.text('caption'), { color: t.color.text['on-error'], fontSize: 10, lineHeight: 12 }]}>{item.count > 99 ? '99+' : item.count}</RNText>
          </View>
        ) : null}
      </View>
      <RNText style={[t.text('caption'), { color, fontWeight: on ? '600' : '500' }]}>{item.label}</RNText>
    </Pressable>
  );
}

export function TabBar<K extends string>({ items, value, onChange, bottomInset = 0 }: { items: TabBarItem<K>[]; value: K; onChange: (k: K) => void; bottomInset?: number }) {
  const t = useTheme();
  return (
    <View accessibilityRole="tablist" style={{ flexDirection: 'row', paddingTop: 6, paddingBottom: 6 + bottomInset, paddingHorizontal: t.space.inline.xs, backgroundColor: t.color.background.surface, borderTopWidth: 1, borderTopColor: t.color.border.subtle }}>
      {items.map((it) => <Item key={it.key} item={it} on={it.key === value} onPress={() => onChange(it.key)} />)}
    </View>
  );
}
