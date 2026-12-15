// Icon button for the app. Spec: components/icon-button/README.md
//   <IconButton icon="x" label="Close" onPress={close} />
//   <IconButton icon="heart" label="Save" selected={saved} onPress={() => setSaved(!saved)} />   a toggle
// `label` is required: there's no visible word, so screen readers need it.
// Square, so its shape follows the theme's roundness (a circle in the pill theme).
import React, { useRef, useState } from 'react';
import { ActivityIndicator, Animated, GestureResponderEvent, Pressable, StyleProp, View, ViewStyle } from 'react-native';
import { colorsFor, ButtonVariant, ButtonSize, SQUASH_X, SQUASH_Y } from './Button';
import { Icon, IconName } from './Icon';
import { useTheme, Theme } from './theme';

export type IconButtonProps = {
  icon: IconName;
  /** What the button does, read by screen readers: "Close", "More options". Required. */
  label: string;
  onPress?: (e: GestureResponderEvent) => void;
  /** Ghost is the default: most icon buttons are quiet helpers. */
  variant?: ButtonVariant;
  /** "danger" for Remove / Delete. */
  tone?: 'danger';
  size?: ButtonSize;
  /** Makes it a toggle (Ghost or Secondary only). Selected = filled icon + soft tint. */
  selected?: boolean;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function IconButton({
  icon, label, onPress, variant = 'ghost', tone, size = 'md', selected, disabled = false, loading = false, style,
}: IconButtonProps) {
  const t = useTheme();
  const [pressed, setPressed] = useState(false);
  const squash = useRef(new Animated.Value(0)).current;
  const blocked = disabled || loading;
  const isToggle = selected !== undefined;
  const on = !!selected && !disabled;

  let c = colorsFor(t, variant, disabled, tone);
  if (on) c = { ...c, bg: t.color.background['primary-subtle'], fg: t.color.text['on-primary-subtle'] };

  const box = t.size.control.mobile[size];
  const iconSize = ({ sm: 'sm', md: 'md', lg: 'lg' } as const)[size];
  const ring = c.ring ? t.borderWidth['1-5'] : 0;
  const slop = Math.max(0, (t.size['touch-target'] - box) / 2);

  const springTo = (toValue: number, spring: Theme['motion']['move']) =>
    Animated.spring(squash, { toValue, ...spring, useNativeDriver: true }).start();
  const pressIn = () => { setPressed(true); if (!t.reduceMotion) springTo(1, t.motion.feedback); };
  const pressOut = () => { setPressed(false); if (!t.reduceMotion) springTo(0, t.motion.move); else squash.setValue(0); };

  return (
    <Pressable
      onPress={blocked ? undefined : onPress}
      onPressIn={blocked ? undefined : pressIn}
      onPressOut={blocked ? undefined : pressOut}
      hitSlop={slop}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, busy: loading, ...(isToggle ? { selected: !!selected } : {}) }}
      style={style}
    >
      <Animated.View
        style={{
          width: box, height: box, alignItems: 'center', justifyContent: 'center',
          borderRadius: Math.min(t.radius.control, box / 2),
          borderWidth: ring, borderColor: c.ring,
          backgroundColor: pressed && !blocked ? c.pressed : c.bg,
          transform: [
            { scaleX: squash.interpolate({ inputRange: [0, 1], outputRange: [1, 1 + SQUASH_X] }) },
            { scaleY: squash.interpolate({ inputRange: [0, 1], outputRange: [1, 1 - SQUASH_Y] }) },
          ],
        }}
      >
        <View style={{ opacity: loading ? 0 : 1 }}>
          <Icon name={icon} size={iconSize} color={c.fg} weight={on ? 'filled' : undefined} />
        </View>
        {loading && (
          <View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center' }} pointerEvents="none">
            <ActivityIndicator size="small" color={c.fg} />
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
}
