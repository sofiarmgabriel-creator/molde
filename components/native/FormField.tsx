// Form field for the app. Spec: components/form-field/README.md
//   <FormField label="Email" hint="We'll send receipts here." error={emailError} optional>
//     <Input value={email} onChangeText={setEmail} onBlur={check} keyboardType="email-address" />
//   </FormField>
//   <FormField label="Note" counter={{ value: note.length, max: 140 }}><Input multiline … /></FormField>
// When to show `error` follows the plan's rule: after people leave a field they typed in, or on submit; clear it
// as soon as it's fixed. FormField gives the control its label, hint/error and invalid state, and announces new errors.
import React, { useEffect } from 'react';
import { AccessibilityInfo, Text as RNText, View } from 'react-native';
import { Icon } from './Icon';
import { useTheme } from './theme';

export type FormFieldProps = {
  label: string;
  optional?: boolean;
  hint?: string;
  /** The error message. Leave empty when there's no error. */
  error?: string;
  counter?: { value: number; max: number };
  children: React.ReactElement;
};

export function FormField({ label, optional, hint, error, counter, children }: FormFieldProps) {
  const t = useTheme();
  useEffect(() => { if (error) AccessibilityInfo.announceForAccessibility(error); }, [error]);
  const over = counter ? counter.value > counter.max : false;
  const small = t.text('body-sm');

  // The control gets the label and the hint or error, so screen readers read them together
  const control = React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
    accessibilityLabel: optional ? `${label}, optional` : label,
    accessibilityHint: error || hint,
    invalid: !!error,
  });

  return (
    <View style={{ gap: t.space.stack.xs }}>
      <RNText style={[t.text('label'), { color: t.color.text.primary }]} importantForAccessibility="no" accessibilityElementsHidden>
        {label}
        {optional && <RNText style={[small, { color: t.color.text.secondary }]}> (optional)</RNText>}
      </RNText>
      {control}
      {(error || hint || counter) && (
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: t.space.inline.md }}>
          {error ? (
            <View style={{ flex: 1, flexDirection: 'row', gap: t.space.inline.xs, alignItems: 'flex-start' }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
              <View style={{ marginTop: ((small.lineHeight as number) - t.size.icon.sm) / 2 }}><Icon name="warning-circle" size="sm" color={t.color.text.error} /></View>
              <RNText style={[small, { color: t.color.text.error, flex: 1 }]}>{error}</RNText>
            </View>
          ) : hint ? (
            <RNText style={[small, { color: t.color.text.secondary, flex: 1 }]} importantForAccessibility="no" accessibilityElementsHidden>{hint}</RNText>
          ) : <View style={{ flex: 1 }} />}
          {counter && (
            <RNText
              style={[t.text('caption'), { color: over ? t.color.text.error : t.color.text.secondary, fontVariant: ['tabular-nums'] }]}
              accessibilityLabel={`${counter.value} of ${counter.max} characters`}
            >
              {counter.value}/{counter.max}
            </RNText>
          )}
        </View>
      )}
    </View>
  );
}
