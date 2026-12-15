// The bottom sheet that Select and Menu open on phones (shared). Slides up with the theme's "move" spring,
// over a dimmed page; tapping outside or the phone's back gesture closes it.
import React, { useEffect, useRef } from 'react';
import { Animated, Modal, Pressable, ScrollView, Text as RNText, useWindowDimensions, View } from 'react-native';
import { Icon, IconName } from './Icon';
import { useTheme } from './theme';

export type SheetItem = {
  key: string;
  label: string;
  icon?: IconName;
  hint?: string;
  checked?: boolean;
  disabled?: boolean;
  tone?: 'danger' | 'error';
  /** Show a divider above this item. */
  dividerBefore?: boolean;
};

export function OptionSheet({ visible, title, items, role, onPick, onClose }: {
  visible: boolean; title: string; items: SheetItem[]; role: 'radio' | 'menuitem';
  onPick: (key: string) => void; onClose: () => void;
}) {
  const t = useTheme();
  const { height } = useWindowDimensions();
  const y = useRef(new Animated.Value(height)).current;
  useEffect(() => {
    if (!visible) return;
    y.setValue(t.reduceMotion ? 0 : height * 0.5);
    if (!t.reduceMotion) Animated.spring(y, { toValue: 0, ...t.motion.move, useNativeDriver: true }).start();
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable style={{ flex: 1, backgroundColor: t.color.background.inverse, opacity: 0.32 }} onPress={onClose} accessibilityLabel="Close" accessibilityRole="button" />
      <Animated.View
        accessibilityViewIsModal
        style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: height * 0.7,
          ...t.surface.raised, borderBottomWidth: 0,
          borderTopLeftRadius: t.radius.sheet, borderTopRightRadius: t.radius.sheet,
          paddingTop: t.space.inline.sm, paddingBottom: t.space.inset.lg, paddingHorizontal: t.space.inline.sm,
          transform: [{ translateY: y }],
        }}
      >
        <View style={{ alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: t.color.border.default, marginBottom: t.space.inline.sm }} />
        <RNText accessibilityRole="header" style={[t.text('label'), { color: t.color.text.secondary, paddingHorizontal: t.space.inline.md, paddingVertical: t.space.inline.sm }]}>{title}</RNText>
        <ScrollView>
          {items.map((it) => {
            const color = it.disabled ? t.color.text.disabled : (it.tone === 'error' || it.tone === 'danger') ? t.color.text.error : t.color.text.primary;
            return (
              <View key={it.key}>
                {it.dividerBefore && <View style={{ height: 1, backgroundColor: t.color.border.subtle, marginVertical: t.space.inline.xs }} />}
                <Pressable
                  onPress={() => { onPick(it.key); onClose(); }}
                  disabled={it.disabled}
                  accessibilityRole={role}
                  accessibilityState={{ disabled: it.disabled, ...(role === 'radio' ? { checked: !!it.checked } : {}) }}
                  style={({ pressed }) => ({
                    flexDirection: 'row', alignItems: 'center', gap: t.space.inline.md, minHeight: t.size['touch-target'],
                    paddingHorizontal: t.space.inline.md, borderRadius: t.radius.small,
                    backgroundColor: pressed ? t.color.background.pressed : 'transparent',
                  })}
                >
                  {it.icon && <Icon name={it.icon} color={it.tone === 'error' || it.tone === 'danger' || it.disabled ? color : t.color.text.secondary} />}
                  <RNText style={[t.text('body-md'), { flex: 1, color, fontWeight: it.checked ? '600' : '400' }]}>{it.label}</RNText>
                  {it.hint && <RNText style={[t.text('body-sm'), { color: t.color.text.secondary }]}>{it.hint}</RNText>}
                  {it.checked && <Icon name="check" color={t.color.text.primary} />}
                </Pressable>
              </View>
            );
          })}
        </ScrollView>
      </Animated.View>
    </Modal>
  );
}
