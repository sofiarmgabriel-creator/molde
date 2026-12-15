// Badge for the app. Spec: components/badge/README.md. Shows a status; it can't be pressed.
//   <Badge tone="success" icon="check">Paid</Badge>      <Badge tone="warning" dot>Pending</Badge>
//   Count on an icon: wrap the IconButton in a View and add <Badge attach tone="error" emphasis="strong">3</Badge>
//   (no children = a small "something new" dot). Put the count in the IconButton's label too.
import React from 'react';
import { Text as RNText, View } from 'react-native';
import { Icon, IconName } from './Icon';
import { useTheme, Theme } from './theme';

export type BadgeTone = 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'info';
export type BadgeProps = {
  children?: string | number;
  tone?: BadgeTone;
  emphasis?: 'subtle' | 'strong';
  size?: 'sm' | 'md';
  dot?: boolean;
  icon?: IconName;
  /** Pinned to the top corner of its parent (an icon button). Numbers over 99 show "99+". */
  attach?: boolean;
};

export function badgeColors(t: Theme, tone: BadgeTone, strong: boolean) {
  const b = t.color.background, x = t.color.text;
  if (tone === 'neutral') return strong ? { bg: b.inverse, fg: x.inverse } : { bg: b.subtle, fg: x.primary };
  if (tone === 'primary') return strong ? { bg: b.primary, fg: x['on-primary'] } : { bg: b['primary-subtle'], fg: x['on-primary-subtle'] };
  if (tone === 'accent') return strong ? { bg: b.accent, fg: x['on-accent'] } : { bg: b['accent-subtle'], fg: x['on-accent-subtle'] };
  return strong ? { bg: b[tone], fg: x[`on-${tone}`] } : { bg: b[`${tone}-subtle`], fg: x[tone] };
}

export function Badge({ children, tone = 'neutral', emphasis = 'subtle', size = 'md', dot, icon, attach }: BadgeProps) {
  const t = useTheme();
  const c = badgeColors(t, tone, emphasis === 'strong');
  const small = size === 'sm' || attach;
  const h = small ? t.size.icon.md : t.size.icon.lg;
  const text = typeof children === 'number' && children > 99 ? '99+' : children;
  const empty = attach && (text === undefined || text === '');
  const ring = attach ? { borderWidth: t.borderWidth['2'], borderColor: t.color.background.page } : null;

  if (empty) {
    const d = t.size.icon.sm / 2 + t.borderWidth['2'] * 2;
    return <View accessible={false} style={[{ position: 'absolute', top: t.space.inline.sm - 2, right: t.space.inline.sm - 2, width: d, height: d, borderRadius: d / 2, backgroundColor: c.bg }, ring]} />;
  }
  return (
    <View
      accessible={!attach}
      importantForAccessibility={attach ? 'no-hide-descendants' : 'auto'}
      style={[
        {
          flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: t.space.inline.xs,
          height: h + (attach ? t.borderWidth['2'] * 2 : 0), minWidth: attach ? h : undefined, justifyContent: 'center',
          paddingHorizontal: small ? t.space.inline.xs : t.space.inline.sm,
          borderRadius: attach ? h : t.radius.small, backgroundColor: c.bg,
        },
        attach ? { position: 'absolute', top: -2, right: -2 } : null,
        ring,
      ]}
    >
      {dot && <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.fg }} />}
      {icon && <Icon name={icon} size="sm" color={c.fg} />}
      <RNText style={[t.text(small ? 'caption' : 'label'), { color: c.fg, fontVariant: ['tabular-nums'] }]}>{text}</RNText>
    </View>
  );
}
