// Dialog for the app. Spec: components/dialog/README.md. On phones it's a bottom sheet that slides up with the theme's spring.
//   <Dialog visible={open} onClose={() => setOpen(false)} title="Close your account?" description="This can't be undone." tone="error" icon="warning-circle"
//     actions={[{ label: 'Keep account', onPress: close }, { label: 'Close account', tone: 'danger', onPress: closeAccount }]}>
//     <Text tone="secondary">You still have €12,480.20…</Text>
//   </Dialog>
// Header: icon · title · ✕ on one line, the optional description under the title (same as the web).
// The first action is the safe one; on phones actions stack, main action on top. `modal` stops a tap on the dimmed page from closing it.
import React, { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Modal, Pressable, ScrollView, Text as RNText, useWindowDimensions, View } from 'react-native';
import { Button, ButtonVariant } from './Button';
import { Icon, IconName } from './Icon';
import { IconButton } from './IconButton';
import { InContainer, useTheme } from './theme';

export type DialogAction = { label: string; onPress: () => void; variant?: ButtonVariant; tone?: 'danger' };
export type DialogProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  /** A short line under the title, read with it by screen readers. */
  description?: string;
  icon?: IconName;
  /** The ✕ in the corner. On by default: every dialog has one. */
  closeButton?: boolean;
  tone?: 'info' | 'success' | 'warning' | 'error';
  actions?: DialogAction[];
  modal?: boolean;
  /** Fills the whole screen, for a task that needs all of it (a demo, a long form). No dimmed page, no corners. */
  fullscreen?: boolean;
  children?: React.ReactNode;
};

export function Dialog({ visible, onClose, title, description, icon, tone = 'info', closeButton = true, actions = [], modal, fullscreen, children }: DialogProps) {
  const t = useTheme();
  const { height } = useWindowDimensions();
  const y = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!visible) return;
    AccessibilityInfo.announceForAccessibility(description ? `${title}. ${description}` : title);
    if (t.reduceMotion) { y.setValue(0); return; }
    y.setValue(height * 0.4);
    Animated.spring(y, { toValue: 0, ...t.motion.move, useNativeDriver: true }).start();
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  const r = Math.min(t.radius.sheet, 28);
  const ordered = [...actions].reverse(); // main action on top when stacked
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable style={{ flex: 1, backgroundColor: t.color.background.inverse, opacity: 0.4 }} onPress={modal ? undefined : onClose}
        accessibilityLabel={modal ? undefined : 'Close'} accessible={!modal} />
      <Animated.View
        accessibilityViewIsModal
        style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, ...(fullscreen ? { top: 0 } : { maxHeight: height * 0.88 }),
          ...t.surface.raised, borderBottomWidth: 0, borderTopLeftRadius: fullscreen ? 0 : r, borderTopRightRadius: fullscreen ? 0 : r,
          paddingHorizontal: t.space.inset.md, paddingBottom: t.space.inset.lg, gap: t.space.stack.sm,
          transform: [{ translateY: y }],
        }}
      >
        {!fullscreen && <View style={{ alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: t.color.border.default, marginTop: t.space.inline.sm }} />}
        {/* Header: icon · title · ✕ on one line; the description under the title */}
        <View style={{ marginTop: t.space.inline.sm, marginBottom: t.space.stack.md - t.space.stack.sm, gap: t.space.stack.xs }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.inline.md }}>
            {icon && (
              <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: t.color.background[`${tone}-subtle`], alignSelf: 'flex-start', marginTop: ((t.text('heading-sm').lineHeight ?? 0) - 40) / 2 }}>
                <Icon name={icon} size="lg" color={t.color.text[tone]} />
              </View>
            )}
            <RNText accessibilityRole="header" style={[t.text('heading-sm'), { flex: 1, color: t.color.text.primary }]}>{title}</RNText>
            {/* ✕ lines up with the title's first line, not the middle of a two-line title */}
            {closeButton && <IconButton icon="x" label="Close" size="sm" onPress={onClose}
              style={{ alignSelf: 'flex-start', marginTop: ((t.text('heading-sm').lineHeight ?? 0) - t.size.control.mobile.sm) / 2, marginBottom: -t.space.inline.sm, marginRight: -t.space.inline.sm }} />}
          </View>
          {description && (
            <RNText style={[t.text('body-sm'), { color: t.color.text.secondary, marginLeft: icon ? 40 + t.space.inline.md : 0 }]}>{description}</RNText>
          )}
        </View>
        {children && <ScrollView style={{ flexGrow: 0 }}><InContainer.Provider value>{children}</InContainer.Provider></ScrollView>}
        {ordered.length > 0 && (
          <View style={{ gap: t.space.inline.sm, marginTop: t.space.inline.sm }}>
            {ordered.map((a, i) => (
              <View key={a.label} style={{ alignSelf: 'stretch' }}>
                <Button label={a.label} variant={a.variant ?? (i === 0 && ordered.length > 1 ? 'primary' : 'secondary')} tone={a.tone} onPress={a.onPress} style={{ alignSelf: 'stretch' }} />
              </View>
            ))}
          </View>
        )}
      </Animated.View>
    </Modal>
  );
}
