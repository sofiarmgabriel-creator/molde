// Header for the app. Spec: components/header/README.md
//   <Header title="Payment" onBack={goBack} actions={[<IconButton key="share" icon="share-network" label="Share" />]} />
//   Large title: <Header title="Activity" large scrollY={scrollY} />  with  const scrollY = useRef(new Animated.Value(0)).current;
//   and <Animated.ScrollView onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}>
// The large title fades and the bar's title rises in as you scroll; a line appears under the bar once scrolled.
import React from 'react';
import { Animated, Text as RNText, View } from 'react-native';
import { IconButton } from './IconButton';
import { useTheme } from './theme';

export type HeaderProps = {
  title: string;
  onBack?: () => void;
  onMenu?: () => void;
  actions?: React.ReactNode[];
  large?: boolean;
  scrollY?: Animated.Value;
};

export function Header({ title, onBack, onMenu, actions = [], large, scrollY }: HeaderProps) {
  const t = useTheme();
  const y = scrollY ?? new Animated.Value(0);
  const largeH = 56;
  const barTitle = large ? y.interpolate({ inputRange: [largeH - 24, largeH], outputRange: [0, 1], extrapolate: 'clamp' }) : 1;
  const line = y.interpolate({ inputRange: [0, 4], outputRange: [0, 1], extrapolate: 'clamp' });
  return (
    <View style={{ backgroundColor: t.color.background.page }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.inline.sm, minHeight: t.size.control.mobile.lg, paddingHorizontal: t.space.inset.md }}>
        {onBack && <View style={{ marginLeft: -t.space.inline.sm }}><IconButton icon="arrow-left" label="Back" onPress={onBack} /></View>}
        {!onBack && onMenu && <View style={{ marginLeft: -t.space.inline.sm }}><IconButton icon="list" label="Menu" onPress={onMenu} /></View>}
        <Animated.Text
          accessibilityRole={large ? undefined : 'header'}
          importantForAccessibility={large ? 'no-hide-descendants' : 'auto'}
          numberOfLines={1}
          style={[t.text('heading-sm'), { flex: 1, color: t.color.text.primary, opacity: barTitle as unknown as number }]}
        >
          {title}
        </Animated.Text>
        {actions.length > 0 && <View style={{ flexDirection: 'row', gap: t.space.inline.xs, marginRight: -t.space.inline.sm }}>{actions}</View>}
      </View>
      {large && (
        <Animated.View style={{ opacity: y.interpolate({ inputRange: [0, largeH - 16], outputRange: [1, 0], extrapolate: 'clamp' }) }}>
          <RNText accessibilityRole="header" style={[t.text('heading-lg'), { color: t.color.text.primary, paddingHorizontal: t.space.inset.md, paddingBottom: t.space.stack.md }]}>{title}</RNText>
        </Animated.View>
      )}
      <Animated.View style={{ height: 1, backgroundColor: t.color.border.subtle, opacity: line }} />
    </View>
  );
}
