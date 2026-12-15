// Checkbox for the app. Spec: components/checkbox/README.md
//   <Checkbox label="Save Ana as a recipient" checked={save} onChange={setSave} />
//   <Checkbox label="All accounts" checked="mixed" onChange={…} />      indeterminate
// The whole row is pressable and at least 48px tall. The check draws itself (not with Reduce motion).
import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, Text as RNText, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSquash } from './motion';
import { useTheme } from './theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);

export type CheckboxProps = {
  label: string;
  hint?: string;
  checked: boolean | 'mixed';
  onChange: (next: boolean) => void;
  disabled?: boolean;
  invalid?: boolean;
};

export function Checkbox({ label, hint, checked, onChange, disabled, invalid }: CheckboxProps) {
  const t = useTheme();
  const squash = useSquash(0.08, 0.14);
  const on = checked !== false;
  const draw = useRef(new Animated.Value(on ? 1 : 0)).current;
  useEffect(() => {
    if (t.reduceMotion) draw.setValue(on ? 1 : 0);
    else Animated.timing(draw, { toValue: on ? 1 : 0, duration: on ? 250 : 100, useNativeDriver: false }).start();
  }, [on]); // eslint-disable-line react-hooks/exhaustive-deps

  const s = t.size.icon.md;
  const fill = disabled ? t.color.background.disabled : on ? t.color.background.primary : t.color.background.surface;
  const ring = disabled ? t.color.border.subtle : on ? t.color.background.primary : invalid ? t.color.border.error : t.color.border.strong;
  const mark = disabled ? t.color.text.secondary : t.color.text['on-primary']; // readable even when disabled
  const body = t.text('body-md');

  return (
    <Pressable
      onPress={() => onChange(checked !== true)}
      onPressIn={squash.pressIn}
      onPressOut={squash.pressOut}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ checked, disabled }}
      style={{ flexDirection: 'row', gap: t.space.inline.md, minHeight: t.size['touch-target'], alignItems: 'center' }}
    >
      <Animated.View
        style={{
          width: s, height: s, borderRadius: Math.min(t.radius.small, s / 4),
          borderWidth: 2, borderColor: ring, backgroundColor: fill, transform: squash.transform,
        }}
      >
        <Svg width="100%" height="100%" viewBox="0 0 24 24" style={{ position: 'absolute', top: -2, left: -2, width: s, height: s }}>
          <AnimatedPath
            d={checked === 'mixed' ? 'M6.5 12h11' : 'M5 12.5l4.5 4.5L19 7.5'}
            stroke={mark} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" fill="none"
            strokeDasharray={24}
            strokeDashoffset={draw.interpolate({ inputRange: [0, 1], outputRange: [24, 0] })}
          />
        </Svg>
      </Animated.View>
      <View style={{ flex: 1 }}>
        <RNText style={[body, { color: disabled ? t.color.text.disabled : t.color.text.primary }]}>{label}</RNText>
        {hint && <RNText style={[t.text('body-sm'), { color: disabled ? t.color.text.disabled : t.color.text.secondary }]}>{hint}</RNText>}
      </View>
    </Pressable>
  );
}
