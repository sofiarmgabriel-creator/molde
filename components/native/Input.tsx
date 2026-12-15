// Input & Textarea for the app. Spec: components/input/README.md
//   <Input accessibilityLabel="Amount" prefix="€" keyboardType="decimal-pad" value={v} onChangeText={setV} />
//   <Input leadingIcon="magnifying-glass" placeholder="Search" trailing={<IconButton icon="x" label="Clear" size="sm" />} />
//   <Input multiline placeholder="Note" />          grows with the text
// Always pair it with a visible label (Form field, Phase 5). Text is 16px, so iPhones never zoom.
import React, { useState } from 'react';
import { StyleProp, Text as RNText, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { Icon, IconName } from './Icon';
import { useTheme } from './theme';

export type InputProps = Omit<TextInputProps, 'editable' | 'style'> & {
  size?: 'sm' | 'md' | 'lg';
  leadingIcon?: IconName;
  prefix?: string;
  suffix?: string;
  /** An Icon button at the end: clear, show password. */
  trailing?: React.ReactNode;
  /** Shows the error outline. The message (with its icon) comes from FormField. */
  invalid?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Input({
  size = 'md', leadingIcon, prefix, suffix, trailing, invalid, disabled, readOnly, multiline, style, onFocus, onBlur, ...rest
}: InputProps) {
  const t = useTheme();
  const [focused, setFocused] = useState(false);
  const height = t.size.control.mobile[size];
  const px = { sm: t.space.inline.sm, md: t.space.inline.md, lg: t.space.inline.lg }[size];
  const body = t.text('body-md');
  const radius = multiline ? Math.min(t.radius.control, t.radius.card) : t.radius.control;
  const outline = disabled ? t.color.border.subtle : readOnly ? 'transparent' : invalid ? t.color.border.error : t.color.border.strong;
  const muted = disabled ? t.color.text.disabled : t.color.text.secondary;
  const ring = t.focusRing.width + t.focusRing.offset;

  return (
    <View style={[{ position: 'relative' }, style]}>
      <View
        style={{
          flexDirection: 'row', alignItems: multiline ? 'flex-start' : 'center', gap: t.space.inline.sm,
          // a textarea's padding grows with its corners, so text never touches the curve in round themes
          minHeight: height,
          paddingHorizontal: multiline ? Math.max(px, radius * 0.6) : px,
          paddingVertical: multiline ? Math.max(t.space.inline.sm, radius * 0.45) : 0,
          borderRadius: radius, borderWidth: t.borderWidth['1-5'], borderColor: outline,
          backgroundColor: disabled || readOnly ? t.color.background.subtle : t.color.background.surface,
        }}
      >
        {leadingIcon && <Icon name={leadingIcon} size={size === 'sm' ? 'sm' : 'md'} color={muted} />}
        {prefix && <RNText style={[body, { color: muted }]}>{prefix}</RNText>}
        <TextInput
          editable={!disabled}
          readOnly={readOnly}
          multiline={multiline}
          placeholderTextColor={muted}
          onFocus={(e) => { setFocused(true); onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); onBlur?.(e); }}
          accessibilityState={{ disabled }}
          style={{
            flex: 1, padding: 0, margin: 0,
            fontFamily: body.fontFamily, fontSize: body.fontSize, letterSpacing: body.letterSpacing,
            color: disabled ? t.color.text.disabled : t.color.text.primary,
            ...(multiline ? { minHeight: (body.lineHeight ?? 24) * 3, lineHeight: body.lineHeight, textAlignVertical: 'top' as const } : null),
          }}
          {...rest}
        />
        {suffix && <RNText style={[body, { color: muted }]}>{suffix}</RNText>}
        {trailing && <View style={{ marginRight: -t.space.inline.sm }}>{trailing}</View>}
      </View>
      {/* Focus ring: 3px, 2px away from the edge, same as every control */}
      {focused && (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute', top: -ring, bottom: -ring, left: -ring, right: -ring,
            borderRadius: radius + ring, borderWidth: t.focusRing.width, borderColor: t.color.border.focus,
          }}
        />
      )}
    </View>
  );
}
