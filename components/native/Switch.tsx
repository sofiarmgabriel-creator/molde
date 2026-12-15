// Switch for the app. Spec: components/switch/README.md. For settings that apply immediately.
//   <Switch label="Notifications" value={on} onChange={setOn} />
//   <Switch label="Face ID" hint="Unlock the app with your face" labelPosition="start" … />   settings-list style
// The thumb slides with the theme's "move" spring and stretches like a drop while pressed.
import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, Text as RNText, View } from 'react-native';
import { useTheme } from './theme';

export type SwitchProps = {
  label: string;
  hint?: string;
  value: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
  /** "start" puts the label first and stretches the row, like a settings list. */
  labelPosition?: 'start' | 'end';
};

export function Switch({ label, hint, value, onChange, disabled, labelPosition = 'end' }: SwitchProps) {
  const t = useTheme();
  const w = t.size.control.desktop.md; // 40
  const h = t.size.icon.lg;            // 24
  const pad = t.borderWidth['3'];
  const thumb = h - pad * 2;
  const stretchBy = t.space.inline.xs;
  const pos = useRef(new Animated.Value(value ? 1 : 0)).current;
  const stretch = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (t.reduceMotion) pos.setValue(value ? 1 : 0);
    else Animated.spring(pos, { toValue: value ? 1 : 0, ...t.motion.move, useNativeDriver: false }).start();
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  const press = (to: number) => {
    if (t.reduceMotion) return;
    Animated.spring(stretch, { toValue: to, ...t.motion.feedback, useNativeDriver: false }).start();
  };

  const travel = w - h;
  const offTrack = disabled ? t.color.background.disabled : t.color.border.strong;
  const onTrack = disabled ? t.color.background.disabled : t.color.background.primary;
  const body = t.text('body-md');
  const start = labelPosition === 'start';

  return (
    <Pressable
      onPress={() => onChange(!value)}
      onPressIn={() => press(1)}
      onPressOut={() => press(0)}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ checked: value, disabled }}
      style={{
        flexDirection: start ? 'row-reverse' : 'row', justifyContent: start ? 'space-between' : 'flex-start',
        alignItems: 'center', gap: t.space.inline.md, minHeight: t.size['touch-target'],
      }}
    >
      <Animated.View
        style={{
          width: w, height: h, borderRadius: Math.min(t.radius.control, h / 2),
          backgroundColor: pos.interpolate({ inputRange: [0, 1], outputRange: [offTrack, onTrack] }),
        }}
      >
        <Animated.View
          style={{
            position: 'absolute', top: pad, height: thumb,
            borderRadius: Math.max(Math.min(t.radius.control, h / 2) - pad, 0),
            backgroundColor: disabled ? t.color.text.disabled : value ? t.color.text['on-primary'] : t.color.background.surface,
            // the thumb grows toward where it's going, then slides
            width: Animated.add(thumb, Animated.multiply(stretch, stretchBy)),
            left: Animated.add(
              Animated.add(pad, Animated.multiply(pos, travel)),
              Animated.multiply(Animated.multiply(stretch, pos), -stretchBy),
            ),
          }}
        />
      </Animated.View>
      <View style={start ? { flex: 1 } : { flexShrink: 1 }}>
        <RNText style={[body, { color: disabled ? t.color.text.disabled : t.color.text.primary }]}>{label}</RNText>
        {hint && <RNText style={[t.text('body-sm'), { color: disabled ? t.color.text.disabled : t.color.text.secondary }]}>{hint}</RNText>}
      </View>
    </Pressable>
  );
}
