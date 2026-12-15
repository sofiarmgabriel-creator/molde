// Button for the app. Spec: components/button/README.md (same variants, sizes, states and motion as the web)
//   <Button label="Send money" onPress={send} />
//   <Button label="Add funds" variant="secondary" iconBefore="plus" />
//   <Button label="Continue" iconAfter="arrow-right" loading={saving} />
//   <Button label="Saved" success={justSaved} onSuccessEnd={() => setJustSaved(false)} />
//
// Phone sizes: 40 / 48 / 56 tall, and even the small one has a 48×48 tap area.
// The press is the liquid squash: it flattens and widens like a drop, then springs back with the
// theme's motion personality. With Reduce motion on, only the colors change.
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, GestureResponderEvent, Pressable, StyleProp, Text, View, ViewStyle } from 'react-native';
import { Icon, IconName } from './Icon';
import { useTheme, Theme } from './theme';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = {
  label: string;
  onPress?: (e: GestureResponderEvent) => void;
  variant?: ButtonVariant;
  /** "danger" for actions that delete, remove or can't be undone. Works with every variant. */
  tone?: 'danger';
  size?: ButtonSize;
  /** Adds meaning: "Add", "Download". Use before or after, not both. */
  iconBefore?: IconName;
  /** Shows direction: "Continue →", "Open ↗". */
  iconAfter?: IconName;
  disabled?: boolean;
  /** Shows a spinner; the button keeps its width and stops reacting to presses. */
  loading?: boolean;
  /** Shows a check that lands with a little bounce. Calls onSuccessEnd after 1.4s so you can turn it off. */
  success?: boolean;
  onSuccessEnd?: () => void;
  /** Only if the label alone isn't clear enough for a screen reader. */
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
};

export const SQUASH_Y = 0.08; // flattens 8%
export const SQUASH_X = 0.03; // widens 3%

export function colorsFor(t: Theme, variant: ButtonVariant, disabled: boolean, tone?: 'danger') {
  const bg = t.color.background, tx = t.color.text, bd = t.color.border;
  const solid = (fill: 'primary' | 'accent' | 'error', on: 'on-primary' | 'on-accent' | 'on-error') => ({
    bg: bg[fill], pressed: bg[`${fill}-pressed`], fg: tx[on], ring: undefined as string | undefined,
  });
  const c = {
    primary: solid('primary', 'on-primary'),
    accent: solid('accent', 'on-accent'),
    destructive: solid('error', 'on-error'),
    secondary: { bg: 'transparent', pressed: bg.pressed, fg: tx.primary, ring: bd.strong as string | undefined },
    ghost: { bg: 'transparent', pressed: bg.pressed, fg: tx.primary, ring: undefined as string | undefined },
  }[variant];
  if (!disabled && tone === 'danger') {
    if (variant === 'secondary' || variant === 'ghost') return { bg: 'transparent', pressed: bg['error-subtle'], fg: tx.error, ring: variant === 'secondary' ? bd.error : undefined };
    return solid('error', 'on-error');
  }
  if (!disabled) return c;
  const clear = variant === 'secondary' || variant === 'ghost';
  return { bg: clear ? 'transparent' : bg.disabled, pressed: clear ? 'transparent' : bg.disabled, fg: tx.disabled,
    ring: variant === 'secondary' ? bd.subtle : undefined };
}

export function Button({
  label, onPress, variant = 'primary', tone, size = 'md', iconBefore, iconAfter,
  disabled = false, loading = false, success = false, onSuccessEnd, accessibilityHint, style,
}: ButtonProps) {
  const t = useTheme();
  const [pressed, setPressed] = useState(false);
  const squash = useRef(new Animated.Value(0)).current;
  const check = useRef(new Animated.Value(0)).current;
  const blocked = disabled || loading;
  const c = colorsFor(t, variant, disabled, tone);

  // Sizes (phone)
  const height = t.size.control.mobile[size];
  // Ghost keeps the same side padding as the others, so its hover/pressed fill never looks cramped
  const px = { sm: t.space.inline.md, md: t.space.inset.md, lg: t.space.inset.lg }[size];
  const ring = c.ring ? t.borderWidth['1-5'] : 0;
  const trim = t.space.inline.xs; // the icon side gets 4px less padding so it looks balanced
  const padLeft = px - ring - (iconBefore ? trim : 0);
  const padRight = px - ring - (iconAfter && !iconBefore ? trim : 0);
  const iconSize = size === 'sm' ? 'sm' : 'md';
  const textStyle = size === 'lg' ? { ...t.text('body-md'), fontWeight: '600' as const } : t.text('label');
  const tap = t.size['touch-target'];
  const slop = Math.max(0, (tap - height) / 2);

  // Liquid squash: in with the snappy "feedback" spring, out with the "move" spring (weighty overshoots a little)
  const springTo = (toValue: number, spring: Theme['motion']['move']) =>
    Animated.spring(squash, { toValue, ...spring, useNativeDriver: true }).start();
  const pressIn = () => { setPressed(true); if (!t.reduceMotion) springTo(1, t.motion.feedback); };
  const pressOut = () => { setPressed(false); if (!t.reduceMotion) springTo(0, t.motion.move); else squash.setValue(0); };

  // Success: the check lands with the "celebrate" spring, then hands back to the label
  useEffect(() => {
    if (!success) { check.setValue(0); return; }
    if (t.reduceMotion) check.setValue(1);
    else Animated.spring(check, { toValue: 1, ...t.motion.celebrate, useNativeDriver: true }).start();
    const id = setTimeout(() => onSuccessEnd?.(), 1400);
    return () => clearTimeout(id);
  }, [success]); // eslint-disable-line react-hooks/exhaustive-deps

  const contentHidden = loading || success;
  return (
    <Pressable
      onPress={blocked ? undefined : onPress}
      onPressIn={blocked ? undefined : pressIn}
      onPressOut={blocked ? undefined : pressOut}
      hitSlop={{ top: slop, bottom: slop, left: 0, right: 0 }}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled, busy: loading }}
      style={style}
    >
      <Animated.View
        style={{
          flexDirection: 'row', alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start',
          gap: t.space.inline.sm,
          minHeight: height, minWidth: height,
          paddingLeft: padLeft, paddingRight: padRight,
          borderRadius: t.radius.control,
          borderWidth: ring, borderColor: c.ring,
          backgroundColor: pressed && !blocked ? c.pressed : c.bg,
          transform: [
            { scaleX: squash.interpolate({ inputRange: [0, 1], outputRange: [1, 1 + SQUASH_X] }) },
            { scaleY: squash.interpolate({ inputRange: [0, 1], outputRange: [1, 1 - SQUASH_Y] }) },
          ],
        }}
      >
        {/* The content stays in place (invisible) while loading, so the width never jumps */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.inline.sm, opacity: contentHidden ? 0 : 1 }}>
          {iconBefore && <Icon name={iconBefore} size={iconSize} color={c.fg} />}
          <Text style={[textStyle, { color: c.fg }]} numberOfLines={1}>{label}</Text>
          {iconAfter && !iconBefore && <Icon name={iconAfter} size={iconSize} color={c.fg} />}
        </View>
        {loading && (
          <View style={overlay} pointerEvents="none">
            <ActivityIndicator size="small" color={c.fg} />
          </View>
        )}
        {success && (
          <Animated.View style={[overlay, { opacity: check, transform: [{ scale: check }] }]} pointerEvents="none">
            <Icon name="check" size="md" weight="filled" color={c.fg} />
          </Animated.View>
        )}
      </Animated.View>
    </Pressable>
  );
}

const overlay = { position: 'absolute' as const, top: 0, bottom: 0, left: 0, right: 0, alignItems: 'center' as const, justifyContent: 'center' as const };
