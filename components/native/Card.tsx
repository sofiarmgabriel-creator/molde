// Card for the app. Spec: components/card/README.md
//   <Card title="Trip to Lisbon" subtitle="4 nights · 2 people" onPress={open}
//     media={{ uri: 'https://…' }} action={<IconButton icon="dots-three" label="More options" />}
//     footer={<><Button label="Directions" variant="secondary" size="sm" /><Button label="Book now" size="sm" /></>}
//     footerNote="€640 · paid">                 footer = the actions group: list them least → most important; phones stack them, main on top
//     <Text>…</Text>
//   </Card>
// With onPress the whole card opens something (a gentle squash when pressed); `action` and `footer` keep working on their own.
//
// Bold cards (2026-12-04):
//   <Card variant="glow" title="Total balance" value="€12,480" subtitle="+€320 this month" />
//   <Card variant="tinted" tone="accent" icon="arrow-up" title="Spending" value="€1,930" />
//   <Card variant="inverse" title="Budget · Groceries" value="€420" subtitle="of €500 this month" />
//   <Card variant="photo" image={{ uri: 'https://…' }} title="Lisbon trip" subtitle="€840 of €1,200" />
import React from 'react';
import { Animated, Image, ImageSourcePropType, Pressable, StyleSheet, Text as RNText, View } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Icon, IconName } from './Icon';
import base from '../../build/native/tokens.js';
import { useSquash } from './motion';
import { InContainer, OnColor, useTheme } from './theme';

export type CardProps = {
  variant?: 'outlined' | 'elevated' | 'filled' | 'highlight' | 'glow' | 'tinted' | 'inverse' | 'photo';
  /** Glow, Tinted and Highlight: use the accent color instead of the primary. */
  tone?: 'primary' | 'accent';
  /** Photo only: the full-bleed picture (decorative; the title says what the card is about). */
  image?: ImageSourcePropType;
  /** A big number in the display font, the one figure the card is about. */
  value?: string;
  /** A small raised icon tile at the top (great for Tinted cards in a grid). */
  icon?: IconName;
  title?: string;
  subtitle?: string;
  media?: ImageSourcePropType;
  /** A trailing action in the header, e.g. an IconButton that opens a Menu. */
  action?: React.ReactNode;
  /** The card's actions (same rules as every button group). List them from least to most important. */
  footer?: React.ReactNode;
  /** A short note above the actions, like a total. */
  footerNote?: string;
  onPress?: () => void;
  children?: React.ReactNode;
};

// A photo card is dark in every mode, like a real photo under a fade
const SCRIM = '#000000'; // lint-tokens-ignore: photo scrim
const PHOTO_BASE = '#15131c'; // lint-tokens-ignore: shows while the photo loads

/** The card's painted background: glow light, tint wash or photo scrim (react-native-svg, which the app already needs). */
function Backdrop({ kind, a, b, radius }: { kind: 'glow' | 'tinted' | 'photo'; a: string; b: string; radius: number }) {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: radius, overflow: 'hidden' }]}>
      <Svg width="100%" height="100%">
        <Defs>
          <RadialGradient id="g1" cx="100%" cy="0%" rx="55%" ry="70%"><Stop offset="0" stopColor={a} stopOpacity={0.7} /><Stop offset="1" stopColor={a} stopOpacity={0} /></RadialGradient>
          <RadialGradient id="g2" cx="80%" cy="110%" rx="50%" ry="65%"><Stop offset="0" stopColor={b} stopOpacity={0.55} /><Stop offset="1" stopColor={b} stopOpacity={0} /></RadialGradient>
          <LinearGradient id="tint" x1="0" y1="0" x2="0.6" y2="1"><Stop offset="0.1" stopColor={a} /><Stop offset="0.9" stopColor={b} /></LinearGradient>
          <LinearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={SCRIM} stopOpacity={0.45} /><Stop offset="0.3" stopColor={SCRIM} stopOpacity={0.2} />
            <Stop offset="0.5" stopColor={SCRIM} stopOpacity={0.3} /><Stop offset="1" stopColor={SCRIM} stopOpacity={0.75} />
          </LinearGradient>
        </Defs>
        {kind === 'glow' && <><Rect width="100%" height="100%" fill="url(#g1)" /><Rect width="100%" height="100%" fill="url(#g2)" /></>}
        {kind === 'tinted' && <Rect width="100%" height="100%" fill="url(#tint)" />}
        {kind === 'photo' && <Rect width="100%" height="100%" fill="url(#scrim)" />}
      </Svg>
    </View>
  );
}

export function Card({ variant = 'outlined', tone = 'primary', image, value, icon, title, subtitle, media, action, footer, footerNote, onPress, children }: CardProps) {
  const t = useTheme();
  const squash = useSquash(0.01, 0.015);
  // Narrow cards (under 360pt wide, same rule as the web) step the title down to heading-xs, so long titles don't wrap to four lines
  const [narrow, setNarrow] = React.useState(false);
  const onLayout = (e: { nativeEvent: { layout: { width: number } } }) => setNarrow(e.nativeEvent.layout.width < 360);
  const pad = t.space.inset.md;
  const bg = t.color.background, tx = t.color.text;
  const accent = tone === 'accent';
  const look = {
    outlined: t.surface.card,
    elevated: { ...t.surface.card, ...t.elevation(1) },
    filled: { backgroundColor: bg.subtle },
    highlight: { ...t.surface.card, backgroundColor: bg[accent ? 'accent-subtle' : 'primary-subtle'] },
    glow: t.surface.card,
    tinted: { backgroundColor: bg.surface, borderWidth: t.borderWidth[1], borderColor: t.color.border.subtle },
    inverse: { backgroundColor: bg.inverse },
    photo: { backgroundColor: PHOTO_BASE, minHeight: 240, justifyContent: 'flex-end' as const, ...t.elevation(1) }, // dark while the photo loads
  }[variant];
  // Cards that change their own color recolor everything inside to one "on" color, so contrast holds
  const on = {
    highlight: tx[accent ? 'on-accent-subtle' : 'on-primary-subtle'],
    tinted: tx[accent ? 'on-accent-subtle' : 'on-primary-subtle'],
    inverse: tx.inverse,
    photo: base.color.white,
  }[variant as string] as string | undefined;
  const painted = variant === 'glow' || variant === 'tinted' || variant === 'photo';
  const clip = !!media || painted;

  const content = (
    <>
      {variant === 'photo' && image && <Image source={image} accessibilityIgnoresInvertColors style={[StyleSheet.absoluteFill, { borderRadius: t.radius.card }]} resizeMode="cover" />}
      {variant === 'glow' && <Backdrop kind="glow" a={bg[accent ? 'accent' : 'primary']} b={bg[accent ? 'primary' : 'accent']} radius={t.radius.card} />}
      {variant === 'tinted' && <Backdrop kind="tinted" a={bg[accent ? 'accent-subtle' : 'primary-subtle']} b={bg.surface} radius={t.radius.card} />}
      {variant === 'photo' && <Backdrop kind="photo" a="" b="" radius={t.radius.card} />}
      {media && (
        <Image source={media} accessibilityIgnoresInvertColors style={{ margin: -pad, marginBottom: 0, aspectRatio: 16 / 9 }} resizeMode="cover" />
      )}
      {icon && (
        <View style={[{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: Math.max(t.radius.small, t.radius.card - t.space.inline.sm) },
          variant === 'inverse' || variant === 'photo' ? { backgroundColor: (on as string) + '24' } : { backgroundColor: bg.surface, ...t.elevation(1) }]}>
          <Icon name={icon} size="lg" color={on ?? tx.primary} />
        </View>
      )}
      {(title || action) && (
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: t.space.inline.md }}>
          <View style={{ flex: 1, gap: 2 }}>
            {title && <RNText accessibilityRole="header" style={[t.text(value ? 'label' : narrow ? 'heading-xs' : 'heading-sm'), { color: on ?? tx.primary }]}>{title}</RNText>}
            {value && <RNText style={[t.text('heading-md'), { color: on ?? tx.primary, fontVariant: ['tabular-nums'] }]}>{value}</RNText>}
            {subtitle && <RNText style={[t.text('body-sm'), { color: on ?? tx.secondary }]}>{subtitle}</RNText>}
          </View>
          {action && <View style={{ margin: -t.space.inline.sm }}>{action}</View>}
        </View>
      )}
      <InContainer.Provider value>{children}</InContainer.Provider>
      {(footer || footerNote) && (
        <View style={{ gap: t.space.inline.sm }}>
          {footerNote && <RNText style={[t.text('body-sm'), { color: on ?? tx.secondary }]}>{footerNote}</RNText>}
          {/* Phones: stacked full width, the most important (listed last) on top */}
          {footer && <View style={{ flexDirection: 'column-reverse', alignItems: 'stretch', gap: t.space.inline.sm }}>{footer}</View>}
        </View>
      )}
    </>
  );

  const body = (
    // clip only when something is painted inside: clipping would hide the elevated card's shadow on iPhone
    <Animated.View onLayout={onLayout} style={[{ borderRadius: t.radius.card, padding: pad, gap: t.space.stack.md, overflow: clip ? 'hidden' : 'visible' }, look, onPress ? { transform: squash.transform } : null]}>
      {on ? <OnColor color={on}>{content}</OnColor> : content}
    </Animated.View>
  );

  if (!onPress) return body;
  return (
    <Pressable onPress={onPress} onPressIn={squash.pressIn} onPressOut={squash.pressOut} accessibilityRole="button" accessibilityLabel={value ? `${title ?? ''}, ${value}` : title} accessibilityHint={subtitle}>
      {body}
    </Pressable>
  );
}
