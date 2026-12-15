// Icon for the app. Spec: components/icon/README.md
//   <Icon name="arrow-right" />                       decorative, 20px, theme's icon style, text color
//   <Icon name="heart" size="lg" weight="filled" />   one icon can override the theme's style
//   <Icon name="bell" label="Notifications" />        only when no word next to it says the same
// The app has no "color from the text around it", so components pass their label color in `color`.
import React from 'react';
import Svg, { Path } from 'react-native-svg';
import icons from '../../build/native/icons.js';
import { useTheme } from './theme';

export type IconName = keyof typeof icons;
export type IconSize = 'sm' | 'md' | 'lg' | 'xl';

export type IconProps = {
  name: IconName;
  size?: IconSize;
  color?: string;
  weight?: 'outline' | 'filled';
  /** Only for an icon that stands alone. Leave empty when a word next to it says the same. */
  label?: string;
};

export function Icon({ name, size = 'md', color, weight, label }: IconProps) {
  const theme = useTheme();
  const px = theme.size.icon[size];
  const style = weight ?? theme.iconStyle;
  const d = icons[name][style === 'filled' ? 'fill' : 'regular'];
  const a11y = label
    ? { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel: label }
    : { accessible: false, importantForAccessibility: 'no-hide-descendants' as const };
  return (
    <Svg width={px} height={px} viewBox="0 0 256 256" {...a11y}>
      <Path d={d} fill={color ?? theme.color.text.primary} />
    </Svg>
  );
}
