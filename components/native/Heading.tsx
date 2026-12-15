// Heading for the app. Spec: components/heading/README.md
//   <Heading level={1}>Total balance</Heading>            size follows the level: 1 → lg, 2 → md, 3+ → sm
//   <Heading level={3} size="md">Recent activity</Heading>
// Screen readers announce it as a heading, so people can jump between sections.
import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { useTheme } from './theme';

export type HeadingSize = 'display' | 'lg' | 'md' | 'sm';
export type HeadingProps = RNTextProps & {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  size?: HeadingSize;
  tone?: 'primary' | 'secondary';
};

export function Heading({ level, size, tone = 'primary', style, children, ...rest }: HeadingProps) {
  const t = useTheme();
  const s = size ?? (level === 1 ? 'lg' : level === 2 ? 'md' : 'sm');
  const role = s === 'display' ? 'display' : (`heading-${s}` as const);
  return (
    <RNText accessibilityRole="header" style={[t.text(role), { color: t.color.text[tone] }, style]} {...rest}>
      {children}
    </RNText>
  );
}
