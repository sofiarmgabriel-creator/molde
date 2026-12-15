// Segmented control for the app. Spec: components/segmented-control/README.md
//   <SegmentedControl label="Period" value={period} onChange={setPeriod}
//     options={[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }]} />
// The thumb slides with the theme's "move" spring and squeezes like a drop while it travels.
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, Text as RNText, View } from 'react-native';
import { Icon, IconName } from './Icon';
import { useTheme } from './theme';

export type SegmentOption<V extends string> = { value: V; label?: string; icon?: IconName; accessibilityLabel?: string };

export function SegmentedControl<V extends string>({ options, value, onChange, label, size = 'md', fill }: {
  options: SegmentOption<V>[]; value: V; onChange: (v: V) => void; label: string; size?: 'sm' | 'md'; fill?: boolean;
}) {
  const t = useTheme();
  const [w, setW] = useState(0);
  const index = Math.max(0, options.findIndex((o) => o.value === value));
  const pos = useRef(new Animated.Value(index)).current;
  const squeeze = useRef(new Animated.Value(0)).current;
  const h = t.size.control.mobile[size];
  const pad = t.space.inline.xs;
  const segW = w ? (w - pad * 2) / options.length : 0;
  const radius = Math.min(t.radius.control, h / 2);

  useEffect(() => {
    if (t.reduceMotion) { pos.setValue(index); return; }
    Animated.spring(pos, { toValue: index, ...t.motion.move, useNativeDriver: true }).start();
    Animated.sequence([
      Animated.timing(squeeze, { toValue: 1, duration: 120, useNativeDriver: true }),
      Animated.spring(squeeze, { toValue: 0, ...t.motion.feedback, useNativeDriver: true }),
    ]).start();
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={label}
      onLayout={(e) => setW(e.nativeEvent.layout.width)}
      style={{
        flexDirection: 'row', alignSelf: fill ? 'stretch' : 'flex-start', height: h, padding: pad, borderRadius: radius,
        backgroundColor: t.color.background.subtle, borderWidth: 1, borderColor: t.color.border.subtle,
      }}
    >
      {segW > 0 && (
        <Animated.View
          pointerEvents="none"
          style={{
            position: 'absolute', top: pad, bottom: pad, left: pad, width: segW, borderRadius: Math.max(radius - pad, 2),
            backgroundColor: t.color.background['surface-raised'], ...t.elevation(1),
            transform: [
              { translateX: Animated.multiply(pos, segW) },
              { scaleY: squeeze.interpolate({ inputRange: [0, 1], outputRange: [1, 0.86] }) },
              { scaleX: squeeze.interpolate({ inputRange: [0, 1], outputRange: [1, 0.8] }) },
            ],
          }}
        />
      )}
      {options.map((o) => {
        const on = o.value === value;
        const color = on ? t.color.text.primary : t.color.text.secondary;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            accessibilityLabel={o.accessibilityLabel ?? o.label}
            style={{ flex: fill || w ? 1 : undefined, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: t.space.inline.xs, paddingHorizontal: t.space.inline.md }}
          >
            {o.icon && <Icon name={o.icon} size={size === 'sm' ? 'sm' : 'md'} color={color} />}
            {o.label && <RNText style={[t.text(size === 'sm' ? 'caption' : 'label'), { color, fontWeight: on ? '600' : '500' }]}>{o.label}</RNText>}
          </Pressable>
        );
      })}
    </View>
  );
}
