// Tabs for the app. Spec: components/tabs/README.md
//   const [tab, setTab] = useState('overview');
//   <Tabs value={tab} onChange={setTab} tabs={[{ key: 'overview', label: 'Overview' }, { key: 'activity', label: 'Activity', count: 3 }]} />
//   {tab === 'overview' ? <Overview /> : <Activity />}
// The indicator flows to the new tab: it stretches to reach it, then lets go of the old one.
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, LayoutRectangle, Pressable, ScrollView, Text as RNText, View } from 'react-native';
import { Icon, IconName } from './Icon';
import { useTheme } from './theme';

export type TabItem<K extends string> = { key: K; label: string; icon?: IconName; count?: number };

export function Tabs<K extends string>({ tabs, value, onChange, fill }: { tabs: TabItem<K>[]; value: K; onChange: (key: K) => void; fill?: boolean }) {
  const t = useTheme();
  const [layouts, setLayouts] = useState<Partial<Record<K, LayoutRectangle>>>({});
  const left = useRef(new Animated.Value(0)).current;
  const width = useRef(new Animated.Value(0)).current;
  const placed = useRef(false);
  const pad = t.space.inset.md;
  const ease = Easing.bezier(0.32, 0.72, 0, 1);

  useEffect(() => {
    const l = layouts[value];
    if (!l) return;
    const to = { left: l.x, width: l.width }; // the whole tab, like its pressed area
    if (!placed.current || t.reduceMotion) { left.setValue(to.left); width.setValue(to.width); placed.current = true; return; }
    // read the current position, stretch over both tabs, then settle on the new one
    const fromL = (left as unknown as { _value: number })._value, fromW = (width as unknown as { _value: number })._value;
    const l0 = Math.min(fromL, to.left), r0 = Math.max(fromL + fromW, to.left + to.width);
    Animated.sequence([
      Animated.parallel([
        Animated.timing(left, { toValue: l0, duration: 160, easing: ease, useNativeDriver: false }),
        Animated.timing(width, { toValue: r0 - l0, duration: 160, easing: ease, useNativeDriver: false }),
      ]),
      Animated.parallel([
        Animated.timing(left, { toValue: to.left, duration: 240, easing: ease, useNativeDriver: false }),
        Animated.timing(width, { toValue: to.width, duration: 240, easing: ease, useNativeDriver: false }),
      ]),
    ]).start();
  }, [value, layouts]); // eslint-disable-line react-hooks/exhaustive-deps

  const row = (
    <View accessibilityRole="tablist" style={{ flexDirection: 'row', gap: t.space.inline.xs, flexGrow: 1 }}>
      {tabs.map((tab) => {
        const on = tab.key === value;
        const color = on ? t.color.text.primary : t.color.text.secondary;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            onLayout={(e) => { const lay = e.nativeEvent.layout; setLayouts((prev) => ({ ...prev, [tab.key]: lay })); }}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={tab.count ? `${tab.label}, ${tab.count}` : tab.label}
            style={({ pressed }) => ({
              flex: fill ? 1 : undefined, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: t.space.inline.sm,
              minHeight: t.size['touch-target'], paddingHorizontal: pad,
              backgroundColor: pressed ? t.color.background.pressed : 'transparent',
              borderTopLeftRadius: t.radius.small, borderTopRightRadius: t.radius.small,
            })}
          >
            {tab.icon && <Icon name={tab.icon} color={color} />}
            <RNText style={[t.text('label'), { color }]}>{tab.label}</RNText>
            {tab.count !== undefined && (
              <View style={{ minWidth: 20, height: 20, paddingHorizontal: 6, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: t.color.background['primary-subtle'] }}>
                <RNText style={[t.text('caption'), { color: t.color.text['on-primary-subtle'] }]}>{tab.count}</RNText>
              </View>
            )}
          </Pressable>
        );
      })}
      <Animated.View pointerEvents="none" style={{ position: 'absolute', bottom: 0, height: 3, borderTopLeftRadius: 3, borderTopRightRadius: 3, backgroundColor: t.color.background.primary, left, width }} />
    </View>
  );

  return (
    <View style={{ borderBottomWidth: 1, borderBottomColor: t.color.border.subtle }}>
      {fill ? row : <ScrollView horizontal showsHorizontalScrollIndicator={false}>{row}</ScrollView>}
    </View>
  );
}
