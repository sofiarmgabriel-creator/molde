// Alert for the app. Spec: components/alert/README.md. A message inside the page that stays until fixed or dismissed.
//   <Alert tone="warning" title="Your card expires soon" message="It expires on 31 January."
//     details="Your new card arrives in 3–5 working days."            optional: folded under "Show more"
//     action={{ label: 'Order card', onPress: order }} onDismiss={hide} />   the action sits on the right, next to ✕
// Set `announce` when it appears after something happens, so screen readers read it.
import React, { useEffect, useState } from 'react';
import { AccessibilityInfo, Pressable, Text as RNText, View } from 'react-native';
import { Icon, IconName } from './Icon';
import { alpha, useTheme } from './theme';

export type AlertTone = 'info' | 'success' | 'warning' | 'error';
const ICON: Record<AlertTone, IconName> = { info: 'info', success: 'check-circle', warning: 'warning', error: 'warning-circle' };

export function Alert({ tone = 'info', title, message, details, action, onDismiss, announce }: {
  tone?: AlertTone; title?: string; message: string; details?: string;
  action?: { label: string; onPress: () => void; tone?: 'danger' }; onDismiss?: () => void; announce?: boolean;
}) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  const fg = t.color.text[tone];
  useEffect(() => { if (announce) AccessibilityInfo.announceForAccessibility([title, message].filter(Boolean).join('. ')); }, [announce, title, message]);
  return (
    <View
      accessibilityRole={tone === 'error' || tone === 'warning' ? 'alert' : 'summary'}
      style={{
        flexDirection: 'row', alignItems: 'flex-start', gap: t.space.inline.md,
        padding: t.space.inset.md, borderWidth: t.borderWidth['1'], borderColor: alpha(t.color.background[tone], 0.3),
        borderRadius: Math.min(t.radius.card, 20), backgroundColor: t.color.background[`${tone}-subtle`], overflow: 'hidden',
      }}
    >
      {/* no side bar: a faint tone outline + the tone's own icon, so tone is clear even without color */}
      <View style={{ marginTop: 1 }}><Icon name={ICON[tone]} color={fg} /></View>
      <View style={{ flex: 1, gap: t.space.stack.xs }}>
        {title && <RNText style={[t.text('label'), { color: fg }]}>{title}</RNText>}
        <RNText style={[t.text('body-sm'), { color: fg }]}>{message}</RNText>
        {details && (
          <Pressable onPress={() => setOpen(!open)} accessibilityRole="button" accessibilityState={{ expanded: open }} hitSlop={12}
            style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: t.space.inline.xs, marginTop: t.space.stack.xs }}>
            <RNText style={[t.text('label'), { color: fg, textDecorationLine: 'underline' }]}>{open ? 'Show less' : 'Show more'}</RNText>
            <View style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}><Icon name="caret-down" size="sm" color={fg} /></View>
          </Pressable>
        )}
        {/* Phones have little room, so the action sits under the text, like the web on small screens */}
        {/* The action: a text button in the banner's own color, with the same tint as ✕ when pressed (danger → error red) */}
        {action && (
          <Pressable onPress={action.onPress} accessibilityRole="button" hitSlop={8}
            style={({ pressed }) => ({ alignSelf: 'flex-start', marginTop: t.space.stack.xs, marginLeft: -t.space.inline.sm, minHeight: 32, justifyContent: 'center',
              paddingHorizontal: t.space.inline.sm, borderRadius: Math.min(t.radius.control, 16), backgroundColor: pressed ? `${fg}33` : 'transparent' })}>
            <RNText style={[t.text('label'), { color: action.tone === 'danger' ? t.color.text.error : fg }]}>{action.label}</RNText>
          </Pressable>
        )}
        {/* Details open last, after the action */}
        {details && open && <RNText style={[t.text('body-sm'), { color: fg }]}>{details}</RNText>}
      </View>
      {onDismiss && (
        <Pressable onPress={onDismiss} accessibilityRole="button" accessibilityLabel="Dismiss" hitSlop={8}
          style={({ pressed }) => ({ alignSelf: 'center', width: 32, height: 32, margin: -4, marginRight: -8, borderRadius: Math.min(t.radius.control, 16), alignItems: 'center', justifyContent: 'center', backgroundColor: pressed ? `${fg}33` : 'transparent' })}>
          <Icon name="x" size="sm" color={fg} />
        </Pressable>
      )}
    </View>
  );
}
