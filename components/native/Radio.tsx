// Radio group for the app. Spec: components/radio/README.md
//   <RadioGroup label="Speed" value={speed} onChange={setSpeed} options={[
//     { value: 'standard', label: 'Standard', hint: 'Arrives tomorrow · free' },
//     { value: 'instant', label: 'Instant', hint: 'Arrives in seconds · €1.00' },
//   ]} />
// Selected: the ring flows inward like liquid, leaving a dot. Each row is at least 48px tall.
import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, Text as RNText, View } from 'react-native';
import { useSquash } from './motion';
import { useTheme } from './theme';

export type RadioOption<V extends string> = { value: V; label: string; hint?: string; disabled?: boolean };
export type RadioGroupProps<V extends string> = {
  /** The question. */
  label: string;
  /** Optional hint under the question. */
  hint?: string;
  options: RadioOption<V>[];
  value: V | undefined;
  onChange: (value: V) => void;
  invalid?: boolean;
};

function Radio<V extends string>({ option, selected, onSelect, invalid }: { option: RadioOption<V>; selected: boolean; onSelect: () => void; invalid?: boolean }) {
  const t = useTheme();
  const squash = useSquash(0.08, 0.14);
  const s = t.size.icon.md;
  const fillIn = useRef(new Animated.Value(selected ? 1 : 0)).current;
  useEffect(() => {
    if (t.reduceMotion) fillIn.setValue(selected ? 1 : 0);
    else Animated.spring(fillIn, { toValue: selected ? 1 : 0, ...t.motion.feedback, useNativeDriver: false }).start();
  }, [selected]); // eslint-disable-line react-hooks/exhaustive-deps

  const { disabled } = option;
  const ringOff = disabled ? t.color.border.subtle : invalid ? t.color.border.error : t.color.border.strong;
  const ringOn = disabled ? t.color.text.secondary : t.color.background.primary; // readable even when disabled
  const body = t.text('body-md');
  return (
    <Pressable
      onPress={onSelect}
      onPressIn={squash.pressIn}
      onPressOut={squash.pressOut}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityLabel={option.label}
      accessibilityHint={option.hint}
      accessibilityState={{ checked: selected, disabled }}
      style={{ flexDirection: 'row', gap: t.space.inline.md, minHeight: t.size['touch-target'], alignItems: 'center' }}
    >
      <Animated.View style={{ transform: squash.transform }}>
        <Animated.View
          style={{
            width: s, height: s, borderRadius: s / 2,
            backgroundColor: disabled ? t.color.background.disabled : t.color.background.surface,
            borderColor: selected ? ringOn : ringOff,
            borderWidth: fillIn.interpolate({ inputRange: [0, 1], outputRange: [2, s * 0.3] }),
          }}
        />
      </Animated.View>
      <View style={{ flex: 1 }}>
        <RNText style={[body, { color: disabled ? t.color.text.disabled : t.color.text.primary }]}>{option.label}</RNText>
        {option.hint && <RNText style={[t.text('body-sm'), { color: disabled ? t.color.text.disabled : t.color.text.secondary }]}>{option.hint}</RNText>}
      </View>
    </Pressable>
  );
}

export function RadioGroup<V extends string>({ label, hint, options, value, onChange, invalid }: RadioGroupProps<V>) {
  const t = useTheme();
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} accessibilityHint={hint}>
      <RNText style={[t.text('label'), { color: t.color.text.primary, marginBottom: hint ? 2 : t.space.stack.xs }]}>{label}</RNText>
      {hint && <RNText style={[t.text('body-sm'), { color: t.color.text.secondary, marginBottom: t.space.stack.xs }]}>{hint}</RNText>}
      {options.map((o) => (
        <Radio key={o.value} option={o} selected={o.value === value} onSelect={() => onChange(o.value)} invalid={invalid} />
      ))}
    </View>
  );
}
