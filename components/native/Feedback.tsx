// Divider, Spinner and Skeleton for the app. Specs: components/divider/, components/spinner/, components/skeleton/
//   <Divider />  <Divider strong />  <Divider inset />  <Divider vertical />  <Divider label="or" />
//   <Spinner />  (the phone's own spinner; announced as "Loading")
//   <Skeleton shape="text" width="60%" />  <Skeleton shape="circle" size="lg" />  <Skeleton shape="rect" height={180} />
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, DimensionValue, Easing, Text as RNText, View } from 'react-native';
import { AvatarSize } from './Avatar';
import { TypeRole, useTheme } from './theme';

export function Divider({ strong, inset, vertical, label }: { strong?: boolean; inset?: boolean; vertical?: boolean; label?: string }) {
  const t = useTheme();
  const color = strong ? t.color.border.default : t.color.border.subtle;
  if (label) {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.inline.md }} accessibilityRole="text">
        <View style={{ flex: 1, height: 1, backgroundColor: color }} />
        <RNText style={[t.text('caption'), { color: t.color.text.secondary }]}>{label}</RNText>
        <View style={{ flex: 1, height: 1, backgroundColor: color }} />
      </View>
    );
  }
  return (
    <View
      accessible={false}
      importantForAccessibility="no"
      style={vertical
        ? { width: 1, alignSelf: 'stretch', backgroundColor: color }
        : { height: 1, alignSelf: 'stretch', backgroundColor: color, marginLeft: inset ? t.size.avatar.md + t.space.inline.md : 0 }}
    />
  );
}

export function Spinner({ size = 'md', color, label = 'Loading' }: { size?: 'sm' | 'md' | 'lg'; color?: string; label?: string }) {
  const t = useTheme();
  return (
    <ActivityIndicator
      size={size === 'lg' ? 'large' : 'small'}
      color={color ?? t.color.text.secondary}
      accessibilityRole="progressbar"
      accessibilityLabel={label}
    />
  );
}

export type SkeletonProps = {
  shape?: 'text' | 'circle' | 'rect';
  /** Text: which type role it stands in for (sets its height). */
  role?: TypeRole;
  width?: DimensionValue;
  height?: number;
  /** Circle: same sizes as Avatar. */
  size?: AvatarSize;
};

/** Hidden from screen readers. Put accessibilityLabel="Loading …" and busy state on the area that's loading. */
export function Skeleton({ shape = 'text', role = 'body-md', width = '100%', height, size = 'md' }: SkeletonProps) {
  const t = useTheme();
  const sweep = useRef(new Animated.Value(0)).current;
  const [w, setW] = useState(0);
  useEffect(() => {
    if (t.reduceMotion) return;
    const loop = Animated.loop(Animated.timing(sweep, { toValue: 1, duration: 1600, easing: Easing.bezier(0.32, 0.72, 0, 1), useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [t.reduceMotion]); // eslint-disable-line react-hooks/exhaustive-deps

  const text = t.text(role);
  const fs = text.fontSize ?? 16;
  const lh = (text.lineHeight as number) ?? fs * 1.4;
  const box = shape === 'circle'
    ? { width: t.size.avatar[size], height: t.size.avatar[size], borderRadius: t.size.avatar[size] / 2 }
    : shape === 'rect'
      ? { width, height: height ?? 120, borderRadius: t.radius.card }
      : { width, height: fs, marginVertical: (lh - fs) / 2, borderRadius: t.radius.small };

  return (
    <View
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      onLayout={(e) => setW(e.nativeEvent.layout.width)}
      style={[box, { backgroundColor: t.color.background.subtle, overflow: 'hidden' }]}
    >
      {!t.reduceMotion && w > 0 && (
        <Animated.View
          style={{
            position: 'absolute', top: 0, bottom: 0, width: w * 0.5, opacity: 0.6,
            backgroundColor: t.color.background['surface-raised'],
            transform: [{ translateX: sweep.interpolate({ inputRange: [0, 1], outputRange: [-w * 0.5, w] }) }],
          }}
        />
      )}
    </View>
  );
}
