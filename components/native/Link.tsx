// Link for the app. Spec: components/link/README.md. A link goes somewhere; if it does something, use Button.
//   Inline, inside Text:  <Text>Read the <Link onPress={openPricing}>pricing guide</Link> first.</Text>
//   Standalone:           <Link variant="standalone" icon="arrow-right" onPress={openActivity}>See all transactions</Link>
//   Website:              <Link href="https://phosphoricons.com">Phosphor Icons</Link>   opens in the browser, shows ↗
// In-app destinations use onPress (your app's navigation); web addresses use href.
import React, { useState } from 'react';
import { Linking, Pressable, Text as RNText, View } from 'react-native';
import { Icon, IconName } from './Icon';
import { useTheme } from './theme';

export type LinkProps = {
  children: string;
  onPress?: () => void;
  /** A web address. Opens in the phone's browser. */
  href?: string;
  variant?: 'inline' | 'standalone';
  /** "inherit" takes the color of the text around it (e.g. inside an error message). Inline only. */
  tone?: 'link' | 'inherit';
  /** Standalone only: an icon after the label, usually arrow-right. */
  icon?: IconName;
};

export function Link({ children, onPress, href, variant = 'inline', tone = 'link', icon }: LinkProps) {
  const t = useTheme();
  const [pressed, setPressed] = useState(false);
  const external = !!href && /^https?:/.test(href);
  const go = () => (onPress ? onPress() : href ? Linking.openURL(href) : undefined);
  const color = t.color.text.link;
  const a11y = {
    accessibilityRole: 'link' as const,
    accessibilityHint: external ? 'Opens in your browser' : undefined,
  };

  if (variant === 'standalone') {
    const label = t.text('label');
    const slop = Math.max(0, (t.size['touch-target'] - (label.lineHeight ?? 20)) / 2);
    return (
      <Pressable
        onPress={go}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        hitSlop={{ top: slop, bottom: slop }}
        {...a11y}
        style={{ alignSelf: 'flex-start', borderRadius: t.radius.small, backgroundColor: pressed ? t.color.background['primary-subtle'] : 'transparent' }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.inline.xs }}>
          <RNText style={[label, { color }]}>{children}</RNText>
          {(icon || external) && <Icon name={icon ?? 'arrow-square-out'} size="sm" color={color} />}
        </View>
      </Pressable>
    );
  }

  // Inline: nested inside a Text, so it takes that text's size
  return (
    <RNText
      onPress={go}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      suppressHighlighting
      {...a11y}
      style={{
        ...(tone === 'link' ? { color } : null),
        textDecorationLine: 'underline',
        backgroundColor: pressed ? t.color.background['primary-subtle'] : undefined,
      }}
    >
      {children}
      {external ? ' ↗' : ''}
    </RNText>
  );
}
