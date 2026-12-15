// List & List item for the app. Spec: components/list-item/README.md
//   <List dividers>
//     <ListItem leading={<Avatar name="Ana Silva" decorative />} title="Ana Silva" text="Dinner on Friday"
//       meta="−€42.50" chevron onPress={open} />
//     <ListItem leading={<Icon name="bell" />} title="Notifications" trailing={<Switch … />} />
//     <ListItem title="Rui Costa" actions={[{ label: 'Edit', icon: 'pencil-simple', onPress: edit },
//       { label: 'Remove', icon: 'trash', tone: 'danger', onPress: remove }]} />    1 action = icon button; 2+ = ⋯ menu (phones)
//   </List>
import React from 'react';
import { Pressable, Text as RNText, View } from 'react-native';
import { Icon, IconName } from './Icon';
import { IconButton } from './IconButton';
import { Menu } from './Menu';
import { InContainer, useTheme } from './theme';

export type RowAction = { label: string; icon: IconName; onPress: () => void; tone?: 'danger' };

export type ListItemProps = {
  title: string;
  text?: string;
  overline?: string;
  leading?: React.ReactNode;
  /** Short text on the right: an amount, a time. Uses same-width numbers. */
  meta?: string;
  /** Anything on the right: a Badge, a Switch. */
  trailing?: React.ReactNode;
  /** A › that says "opens another page". */
  chevron?: boolean;
  onPress?: () => void;
  /** Actions on this row (Edit, Remove). Rule: 1 shows as an icon button; 2 or more go in a ⋯ menu, since phones have little room. */
  actions?: RowAction[];
  current?: boolean;
  disabled?: boolean;
};

const DividerContext = React.createContext<{ dividers: false | 'inset' | 'full' }>({ dividers: false });

export function List({ dividers, children }: { dividers?: boolean | 'inset' | 'full'; children: React.ReactNode }) {
  const t = useTheme();
  const mode = dividers === true ? 'inset' : dividers || false;
  const items = React.Children.toArray(children);
  return (
    <View accessibilityRole="list">
      <DividerContext.Provider value={{ dividers: mode }}>
        {items.map((child, i) => (
          <View key={i}>
            {mode && i > 0 && (
              // Dividers never touch the edges: inset starts after the avatar, full starts at the padding; both end at the padding
              <View style={{ height: 1, backgroundColor: t.color.border.subtle, marginLeft: mode === 'inset' ? t.space.inset.md + t.size.avatar.md + t.space.inline.md : t.space.inset.md, marginRight: t.space.inset.md }} />
            )}
            {child}
          </View>
        ))}
      </DividerContext.Provider>
    </View>
  );
}

export function ListItem({ title, text, overline, leading, meta, trailing, chevron, onPress, actions, current, disabled }: ListItemProps) {
  const t = useTheme();
  const fg = disabled ? t.color.text.disabled : current ? t.color.text['on-primary-subtle'] : t.color.text.primary;
  const muted = disabled ? t.color.text.disabled : current ? t.color.text['on-primary-subtle'] : t.color.text.secondary;
  const three = !!(overline && text);
  // Pressed and selected: a rounded layer behind the row that follows the theme's roundness, with a 2pt gap above
  // and below so it never touches the container's edge. Plain list: the control radius; in a card or dialog: the
  // container's radius minus the gap, so the corners run parallel.
  const inContainer = React.useContext(InContainer);
  const hlRadius = inContainer ? Math.max(t.radius.small, t.radius.card - t.space.inline.sm) : t.radius.control;
  const row = (pressed: boolean) => (
    <View style={{
      flexDirection: 'row', alignItems: three ? 'flex-start' : 'center', gap: t.space.inline.md,
      minHeight: t.size.control.mobile.lg, paddingVertical: t.space.inline.md, paddingHorizontal: t.space.inset.md,
    }}>
      {(current || pressed) && (
        <View pointerEvents="none" style={{
          position: 'absolute', top: 2, bottom: 2, left: 0, right: 0, borderRadius: hlRadius,
          backgroundColor: current ? t.color.background['primary-subtle'] : t.color.background.pressed,
        }} />
      )}
      {leading && <View>{leading}</View>}
      <View style={{ flex: 1 }}>
        {overline && <RNText style={[t.text('caption'), { color: muted }]}>{overline}</RNText>}
        <RNText numberOfLines={1} style={[t.text('body-md'), { color: fg }]}>{title}</RNText>
        {text && <RNText style={[t.text('body-sm'), { color: muted }]}>{text}</RNText>}
      </View>
      {(meta || trailing || chevron) && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.inline.sm }}>
          {meta && <RNText style={[t.text('body-sm'), { color: muted, fontVariant: ['tabular-nums'] }]}>{meta}</RNText>}
          {trailing}
          {chevron && <Icon name="caret-right" color={muted} />}
        </View>
      )}
    </View>
  );
  // Row actions sit inside the row, after the content (the pressed shade covers the row; the actions keep their own)
  const acts = actions && actions.length > 0 && (
    <View style={{ position: 'absolute', right: t.space.inset.md - t.space.inline.sm, top: 0, bottom: 0, justifyContent: 'center' }}>
      {actions.length === 1
        ? <IconButton icon={actions[0].icon} label={`${actions[0].label} ${title}`} tone={actions[0].tone} onPress={actions[0].onPress} />
        : <Menu title={title}
            trigger={(open) => <IconButton icon="dots-three" label={`Options for ${title}`} onPress={open} />}
            items={actions.map((a, i) => ({ key: a.label, label: a.label, icon: a.icon, onPress: a.onPress, tone: a.tone,
              dividerBefore: a.tone === 'danger' && i > 0 }))} />}
    </View>
  );
  const pad = acts ? { paddingRight: t.size.control.mobile.md + t.space.inset.md } : null;
  if (!onPress) return <View accessibilityRole="text" style={pad}>{row(false)}{acts}</View>;
  return (
    <View>
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={chevron ? 'link' : 'button'}
      accessibilityLabel={[title, meta].filter(Boolean).join(', ')}
      accessibilityHint={text}
      accessibilityState={{ disabled, selected: current }}
    >
      {({ pressed }) => <View style={pad}>{row(pressed)}</View>}
    </Pressable>
    {acts}
    </View>
  );
}
