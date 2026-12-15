// Toast for the app. Spec: components/toast/README.md
//   Wrap the app once:  <ToastProvider><App /></ToastProvider>
//   Then anywhere:      const toast = useToast();  toast.show({ message: 'Payment sent', icon: 'check-circle' });
//                       toast.show({ message: 'Ana removed', action: { label: 'Undo', onPress: undo } });
//                       toast.show({ message: '€250.00 sent to Ana Silva', tone: 'success' });   tones look like the Alert banner
// One at a time. Stays 50ms per character (4–7s); with an action (Undo) or over 140 characters it stays until closed.
// Where: top center, just under the header. Pass topOffset = the status bar + header height (e.g. from useSafeAreaInsets).
// On tablets (600pt+) it sits top right, 360pt wide. Announced to screen readers without moving focus.
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Pressable, Text as RNText, View, useWindowDimensions } from 'react-native';
import { Icon, IconName } from './Icon';
import { alpha, useTheme } from './theme';

type ToastTone = 'info' | 'success' | 'warning' | 'error';
type ToastOptions = { message: string; icon?: IconName; tone?: ToastTone; action?: { label: string; onPress: () => void }; duration?: number };
const TONE_ICON: Record<ToastTone, IconName> = { info: 'info', success: 'check-circle', warning: 'warning', error: 'warning-circle' };
const ToastContext = createContext<{ show: (o: ToastOptions) => void; hide: () => void }>({ show: () => {}, hide: () => {} });
export const useToast = () => useContext(ToastContext);

// Reading time: 50ms per character, at least 4s and at most 7s; 0 = stays until closed
export const toastDuration = (message: string, hasAction?: boolean) => (hasAction || message.length > 140 ? 0 : Math.min(7000, Math.max(4000, message.length * 50)));

export function ToastProvider({ children, topOffset = 0 }: { children: React.ReactNode; topOffset?: number }) {
  const t = useTheme();
  const wide = useWindowDimensions().width >= 600;
  const [toast, setToast] = useState<(ToastOptions & { id: number }) | null>(null);
  const anim = useRef(new Animated.Value(0)).current;
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const hide = useCallback(() => {
    clearTimeout(timer.current);
    Animated.timing(anim, { toValue: 0, duration: t.reduceMotion ? 0 : 700, useNativeDriver: true }).start(() => setToast(null));
  }, [anim, t.reduceMotion]);

  const show = useCallback((o: ToastOptions) => {
    clearTimeout(timer.current);
    setToast({ ...o, id: Date.now() });
    anim.setValue(0);
    if (t.reduceMotion) anim.setValue(1);
    else Animated.spring(anim, { toValue: 1, ...t.motion.move, useNativeDriver: true }).start();
    const said = o.action ? `${o.message}. ${o.action.label} available.` : o.message;
    // Warnings and errors interrupt what the screen reader is saying, like an Alert banner
    const urgent = o.tone === 'warning' || o.tone === 'error';
    if (urgent && AccessibilityInfo.announceForAccessibilityWithOptions) AccessibilityInfo.announceForAccessibilityWithOptions(said, { queue: false });
    else AccessibilityInfo.announceForAccessibility(said);
    const ms = o.duration ?? toastDuration(o.message, !!o.action);
    if (ms > 0) timer.current = setTimeout(hide, ms);
  }, [anim, hide, t.motion.move, t.reduceMotion]);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Neutral: dark (inverse). Tones: the Alert banner's look, a pale background, colored text a faint tone outline and the tone's own icon
  const tone = toast?.tone;
  const bg = tone ? t.color.background[`${tone}-subtle`] : t.color.background.inverse;
  const fg = tone ? t.color.text[tone] : t.color.text.inverse;
  const icon = toast?.icon ?? (tone ? TONE_ICON[tone] : undefined);

  return (
    <ToastContext.Provider value={{ show, hide }}>
      {children}
      {toast && (
        <Animated.View
          pointerEvents="box-none"
          style={{
            position: 'absolute', top: topOffset + t.space.inline.sm, right: wide ? t.space.inset.lg : t.space.inset.md,
            ...(wide ? { width: 360 } : { left: t.space.inset.md }),
            opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [-24, 0] }) }],
          }}
        >
          {/* outer: the shadow (clipping would hide it on iPhone); inner: the toast itself */}
          <View style={{ borderRadius: Math.min(t.radius.control, 20), ...t.elevation(4) }}>
          <View style={{
            flexDirection: 'row', alignItems: 'center', gap: t.space.inline.md, minHeight: 48,
            paddingVertical: t.space.inline.sm, paddingLeft: t.space.inset.md, paddingRight: t.space.inline.sm,
            borderRadius: Math.min(t.radius.control, 20), backgroundColor: bg, overflow: 'hidden',
            ...(tone ? { borderWidth: t.borderWidth['1'], borderColor: alpha(t.color.background[tone], 0.3) } : null),
          }}>
            {icon && <Icon name={icon} color={fg} />}
            <RNText style={[t.text('body-sm'), { flex: 1, color: fg }]}>{toast.message}</RNText>
            {toast.action && (
              <Pressable onPress={() => { toast.action?.onPress(); hide(); }} accessibilityRole="button" hitSlop={8} style={{ paddingHorizontal: t.space.inline.md, minHeight: 32, justifyContent: 'center' }}>
                <RNText style={[t.text('label'), { color: fg, textDecorationLine: 'underline' }]}>{toast.action.label}</RNText>
              </Pressable>
            )}
            <Pressable onPress={hide} accessibilityRole="button" accessibilityLabel="Close" hitSlop={8} style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="x" size="sm" color={fg} />
            </Pressable>
          </View>
          </View>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
}
