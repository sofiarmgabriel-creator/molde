// Select for the app. Spec: components/select/README.md. On phones it opens a bottom sheet.
//   <FormField label="Currency">
//     <Select placeholder="Choose a currency" value={cur} onChange={setCur}
//       options={[{ value: 'eur', label: 'Euro', hint: 'EUR' }, { value: 'usd', label: 'US dollar', hint: 'USD' }]} />
//   </FormField>
import React, { useState } from 'react';
import { Pressable, Text as RNText, View } from 'react-native';
import { Icon, IconName } from './Icon';
import { OptionSheet } from './OptionSheet';
import { useTheme } from './theme';

export type SelectOption<V extends string> = { value: V; label: string; hint?: string; icon?: IconName; disabled?: boolean };
export type SelectProps<V extends string> = {
  options: SelectOption<V>[];
  value: V | undefined;
  onChange: (value: V) => void;
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  invalid?: boolean;
  /** Set by FormField. */
  accessibilityLabel?: string;
  accessibilityHint?: string;
};

export function Select<V extends string>({
  options, value, onChange, placeholder = 'Choose…', size = 'md', disabled, invalid, accessibilityLabel, accessibilityHint,
}: SelectProps<V>) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  const chosen = options.find((o) => o.value === value);
  const h = t.size.control.mobile[size];
  const outline = disabled ? t.color.border.subtle : invalid ? t.color.border.error : open ? t.color.border.focus : t.color.border.strong;
  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityValue={{ text: chosen?.label ?? 'Nothing chosen' }}
        accessibilityState={{ disabled, expanded: open }}
        style={{
          flexDirection: 'row', alignItems: 'center', gap: t.space.inline.sm, minHeight: h, paddingHorizontal: t.space.inline.md,
          borderRadius: t.radius.control, borderWidth: t.borderWidth['1-5'], borderColor: outline,
          backgroundColor: disabled ? t.color.background.subtle : t.color.background.surface,
        }}
      >
        {chosen?.icon && <Icon name={chosen.icon} color={t.color.text.secondary} />}
        <RNText numberOfLines={1} style={[t.text('body-md'), { flex: 1, color: disabled ? t.color.text.disabled : chosen ? t.color.text.primary : t.color.text.secondary }]}>
          {chosen?.label ?? placeholder}
        </RNText>
        <View style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}>
          <Icon name="caret-down" color={disabled ? t.color.text.disabled : t.color.text.secondary} />
        </View>
      </Pressable>
      <OptionSheet
        visible={open}
        title={accessibilityLabel ?? placeholder}
        role="radio"
        items={options.map((o) => ({ key: o.value, label: o.label, hint: o.hint, icon: o.icon, disabled: o.disabled, checked: o.value === value }))}
        onPick={(k) => onChange(k as V)}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
