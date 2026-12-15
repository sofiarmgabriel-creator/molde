// Tag for the app. Spec: components/tag/README.md
//   Filter:    <Tag label="Food" selected={food} onPress={() => setFood(!food)} />
//   Removable: <Tag label="Lisbon" onRemove={() => remove('Lisbon')} />
//   Static:    <Tag label="Fintech" />
import React from 'react';
import { Animated, Pressable, Text as RNText, View } from 'react-native';
import { Icon, IconName } from './Icon';
import { useSquash } from './motion';
import { useTheme } from './theme';

export type TagProps = {
  label: string;
  icon?: IconName;
  /** Makes it a filter (toggle). Selected = soft tint + a check. */
  selected?: boolean;
  onPress?: () => void;
  /** Adds an ✕ button that removes it ("Remove Lisbon"). */
  onRemove?: () => void;
  disabled?: boolean;
};

export function Tag({ label, icon, selected, onPress, onRemove, disabled }: TagProps) {
  const t = useTheme();
  const squash = useSquash(0.03, 0.08);
  const on = !!selected && !disabled;
  const h = t.size.control.mobile.sm;
  const slop = (t.size['touch-target'] - h) / 2;
  const fg = disabled ? t.color.text.disabled : on ? t.color.text['on-primary-subtle'] : t.color.text.primary;

  const body = (
    <Animated.View
      style={{
        flexDirection: 'row', alignItems: 'center', gap: t.space.inline.xs, height: h,
        paddingLeft: on ? t.space.inline.sm : t.space.inline.md, paddingRight: onRemove ? t.space.inline.xs : t.space.inline.md,
        borderRadius: Math.min(t.radius.control, h / 2), borderWidth: t.borderWidth['1'],
        borderColor: disabled ? t.color.border.subtle : on ? t.color.background.primary : t.color.border.default,
        backgroundColor: on ? t.color.background['primary-subtle'] : onPress ? 'transparent' : t.color.background.subtle,
        transform: onPress ? squash.transform : undefined,
      }}
    >
      {on && <Icon name="check" size="sm" color={fg} />}
      {icon && !on && <Icon name={icon} size="sm" color={fg} />}{/* the check takes the icon's place */}
      <RNText style={[t.text('label'), { color: fg }]}>{label}</RNText>
      {onRemove && (
        <Pressable onPress={onRemove} hitSlop={12} accessibilityRole="button" accessibilityLabel={`Remove ${label}`}
          style={({ pressed }) => ({ width: t.size.icon.lg, height: t.size.icon.lg, borderRadius: Math.min(Math.max(t.radius.control - 4, 2), t.size.icon.lg / 2), alignItems: 'center', justifyContent: 'center', backgroundColor: pressed ? t.color.background.pressed : 'transparent' })}>
          <Icon name="x" size="sm" color={t.color.text.secondary} />
        </Pressable>
      )}
    </Animated.View>
  );

  if (!onPress) return <View style={{ alignSelf: 'flex-start' }}>{body}</View>;
  return (
    <Pressable
      onPress={onPress}
      onPressIn={squash.pressIn}
      onPressOut={squash.pressOut}
      disabled={disabled}
      hitSlop={{ top: slop, bottom: slop }}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!selected, disabled }}
      style={{ alignSelf: 'flex-start' }}
    >
      {body}
    </Pressable>
  );
}
