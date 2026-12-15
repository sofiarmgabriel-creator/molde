// Progress bar and Steps for the app. Spec: components/progress/README.md
//   <ProgressBar label="Groceries" value={0.84} valueText="€420 of €500" />
//   <ProgressBar label="Uploading" indeterminate />
//   <Steps steps={['Recipient', 'Amount', 'Review']} current={1} />        current is 0-based
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Text as RNText, View } from 'react-native';
import { Icon } from './Icon';
import { useTheme } from './theme';

export function ProgressBar({ label, value = 0, valueText, indeterminate, tone, size = 'md' }: {
  label?: string; value?: number; valueText?: string; indeterminate?: boolean; tone?: 'success' | 'warning' | 'error'; size?: 'md' | 'lg';
}) {
  const t = useTheme();
  const [w, setW] = useState(0);
  const v = useRef(new Animated.Value(value)).current;
  const flow = useRef(new Animated.Value(0)).current;
  const h = size === 'lg' ? t.space.inline.sm : t.space.inline.xs;
  const fill = tone ? t.color.text[tone] : t.color.background.primary; // strong shades stand out on the grey track
  const ease = Easing.bezier(0.32, 0.72, 0, 1);

  useEffect(() => {
    if (t.reduceMotion) { v.setValue(value); return; }
    Animated.timing(v, { toValue: Math.min(1, Math.max(0, value)), duration: 500, easing: ease, useNativeDriver: false }).start();
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!indeterminate) return;
    const loop = t.reduceMotion
      ? Animated.loop(Animated.sequence([Animated.timing(flow, { toValue: 1, duration: 800, useNativeDriver: true }), Animated.timing(flow, { toValue: 0, duration: 800, useNativeDriver: true })]))
      : Animated.loop(Animated.timing(flow, { toValue: 1, duration: 1600, easing: ease, useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [indeterminate, t.reduceMotion]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <View style={{ gap: t.space.stack.xs }}>
      {(label || valueText) && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: t.space.inline.md }}>
          {label && <RNText style={[t.text('label'), { color: t.color.text.primary }]}>{label}</RNText>}
          {valueText && <RNText style={[t.text('body-sm'), { color: t.color.text.secondary, fontVariant: ['tabular-nums'] }]}>{valueText}</RNText>}
        </View>
      )}
      <View
        accessibilityRole="progressbar"
        accessibilityLabel={label ?? 'Loading'}
        accessibilityValue={indeterminate ? undefined : { min: 0, max: 100, now: Math.round(value * 100), text: valueText }}
        onLayout={(e) => setW(e.nativeEvent.layout.width)}
        style={{ height: h, borderRadius: h / 2, backgroundColor: t.color.background.subtle, overflow: 'hidden' }}
      >
        {indeterminate ? (
          <Animated.View style={{
            position: 'absolute', top: 0, bottom: 0, width: t.reduceMotion ? w : w * 0.3, borderRadius: h / 2, backgroundColor: fill,
            opacity: t.reduceMotion ? flow.interpolate({ inputRange: [0, 1], outputRange: [1, 0.35] }) : 1,
            transform: t.reduceMotion ? [] : [{ translateX: flow.interpolate({ inputRange: [0, 1], outputRange: [-w * 0.3, w] }) }, { scaleX: flow.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.6, 1.3, 0.6] }) }],
          }} />
        ) : (
          <Animated.View style={{ height: '100%', borderRadius: h / 2, backgroundColor: fill, width: v.interpolate({ inputRange: [0, 1], outputRange: [0, w] }) }} />
        )}
      </View>
    </View>
  );
}

export function Steps({ steps, current, compact }: { steps: string[]; current: number; compact?: boolean }) {
  const t = useTheme();
  return (
    <View accessibilityRole="list" accessibilityLabel={`Step ${current + 1} of ${steps.length}: ${steps[current]}`} style={{ flexDirection: 'row', gap: compact ? 6 : 0 }}>
      {steps.map((label, i) => {
        const done = i < current, on = i === current;
        if (compact) return <View key={label} style={{ flex: 1, height: t.space.inline.xs, borderRadius: 2, backgroundColor: done || on ? t.color.background.primary : t.color.border.default }} />;
        return (
          <View key={label} style={{ flex: 1, gap: t.space.stack.xs }} accessibilityLabel={`${label}${done ? ', completed' : on ? ', current step' : ''}`}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{
                width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center',
                backgroundColor: done ? t.color.background.primary : t.color.background.surface,
                borderWidth: done ? 0 : 2, borderColor: on ? t.color.background.primary : t.color.border.strong,
              }}>
                {done ? <Icon name="check" size="sm" weight="filled" color={t.color.text['on-primary']} />
                  : <RNText style={[t.text('caption'), { fontWeight: '600', color: on ? t.color.text.primary : t.color.text.secondary }]}>{i + 1}</RNText>}
              </View>
              {i < steps.length - 1 && <View style={{ flex: 1, height: 2, marginHorizontal: 8, borderRadius: 1, backgroundColor: done ? t.color.background.primary : t.color.border.default }} />}
            </View>
            {(on || steps.length <= 4) && <RNText style={[t.text('body-sm'), { color: on || done ? t.color.text.primary : t.color.text.secondary, fontWeight: on ? '600' : '400' }]}>{label}</RNText>}
          </View>
        );
      })}
    </View>
  );
}
