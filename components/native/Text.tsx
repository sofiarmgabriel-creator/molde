// Text for the app. Spec: components/text/README.md
//   <Text>Body text</Text>
//   <Text role="caption" tone="secondary">Updated 2 minutes ago</Text>
//   <Text numeric="tabular">€1,111.11</Text>      <Text lines={2}>Long description…</Text>
//   <Text>Send <Text strong>€20</Text> to Ana</Text>
// Follows the phone's text-size setting (React Native scales text by default).
import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { useTheme, Theme } from './theme';

export type TextRole = 'body-lg' | 'body-md' | 'body-sm' | 'label' | 'caption' | 'code';
export type TextTone = 'primary' | 'secondary' | 'disabled' | 'success' | 'warning' | 'error' | 'info' | 'inverse';

export type TextProps = RNTextProps & {
  role?: TextRole;
  tone?: TextTone;
  /** Cut after 1, 2 or 3 lines with "…". Screen readers still get the full text. */
  lines?: 1 | 2 | 3;
  /** Same-width digits, for money, times and tables. */
  numeric?: 'tabular';
  /** Semibold words inside a paragraph. */
  strong?: boolean;
};

export const toneColor = (t: Theme, tone: TextTone) => t.color.text[tone];

export function Text({ role, tone, lines, numeric, strong, style, children, ...rest }: TextProps) {
  const t = useTheme();
  return (
    <RNText
      numberOfLines={lines}
      style={[
        role || !strong ? t.text(role ?? 'body-md') : null, // a bare <Text strong> inside a paragraph inherits its size
        tone || !strong ? { color: toneColor(t, tone ?? 'primary') } : null,
        strong ? { fontWeight: '600' } : null,
        numeric === 'tabular' ? { fontVariant: ['tabular-nums'] } : null,
        style,
      ]}
      {...rest}
    >
      {children}
    </RNText>
  );
}
