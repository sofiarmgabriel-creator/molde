// Tooltip for the app. Spec: components/tooltip/README.md. Phones have no hover, so a long-press shows it for 1.5s.
//   <Tooltip label="Share"><IconButton icon="share-network" label="Share" onPress={share} /></Tooltip>
// The child keeps its own name for screen readers; the tooltip is only visual.
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Text as RNText, View } from 'react-native';
import { useTheme } from './theme';

export function Tooltip({ label, children }: { label: string; children: React.ReactElement }) {
  const t = useTheme();
  const [shown, setShown] = useState(false);
  const fade = useRef(new Animated.Value(0)).current;
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    Animated.timing(fade, { toValue: shown ? 1 : 0, duration: t.reduceMotion ? 0 : 150, useNativeDriver: true }).start();
  }, [shown]); // eslint-disable-line react-hooks/exhaustive-deps

  const child = React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
    onLongPress: () => { setShown(true); clearTimeout(timer.current); timer.current = setTimeout(() => setShown(false), 1500); },
    delayLongPress: 500,
  });

  return (
    <View style={{ alignSelf: 'flex-start' }}>
      {child}
      <Animated.View
        pointerEvents="none"
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
        style={{
          position: 'absolute', bottom: '100%', alignSelf: 'center', marginBottom: t.space.inline.sm, maxWidth: 240,
          paddingVertical: t.space.inline.xs, paddingHorizontal: t.space.inline.sm, borderRadius: t.radius.small,
          backgroundColor: t.color.background.inverse, opacity: fade,
          transform: [{ scale: fade.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) }],
        }}
      >
        <RNText numberOfLines={2} style={[t.text('body-sm'), { color: t.color.text.inverse }]}>{label}</RNText>
      </Animated.View>
    </View>
  );
}
