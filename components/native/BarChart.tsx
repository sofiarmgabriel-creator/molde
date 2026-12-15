// Bar chart for the app. Spec: components/chart/README.md (the same rules as the web chart.js).
//   <BarChart title="Spending by month" subtitle="Last 6 months"
//     categories={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
//     series={[{ name: 'Spending', values: [1480, 1720, 1390, 1810, 1650, 1930] }]}
//     highlight={5} format={(v) => `€${v}`} />
//   Several series: series={[{ name: 'Food', values }, { name: 'Bills', values }]} (side by side) + stack (stacked).
//   orientation="horizontal" for rankings and long names.
// One series = tinted bars, the highlighted one in full color with its value in a pill, no legend.
// Several = the theme's series colors in order; past the theme's count they fold into "Other". Tap a bar for
// its values; "Table" shows every number as a list (screen readers can also read each column's label).
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, LayoutChangeEvent, Pressable, Text as RNText, View } from 'react-native';
import { Button } from './Button';
import { useTheme } from './theme';

export type BarSeries = { name: string; values: number[] };
export type BarChartProps = {
  title: string;
  subtitle?: string;
  categories: string[];
  series: BarSeries[];
  highlight?: number;
  orientation?: 'vertical' | 'horizontal';
  stack?: boolean;
  format?: (v: number) => string;
  height?: number;
};

const BAR = 24, GAP = 2, END = 4;

function niceTicks(max: number, count = 4) {
  if (!(max > 0)) return [0, 1];
  const raw = max / count, mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw)!;
  const top = Math.ceil(max / step) * step;
  return Array.from({ length: Math.round(top / step) + 1 }, (_, i) => +(i * step).toFixed(10));
}

export function BarChart({ title, subtitle, categories, series: input, highlight, orientation = 'vertical', stack = false, format = (v) => v.toLocaleString(), height = 160 }: BarChartProps) {
  const t = useTheme();
  const [table, setTable] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const [plotW, setPlotW] = useState(0);
  const grow = useRef(new Animated.Value(0)).current;
  const horizontal = orientation === 'horizontal';
  const c = t.color as any;

  // Fold series past the theme's distinct colors into "Other"
  const series = useMemo(() => {
    const max = t.chart.seriesMax;
    let s = input.map((x) => ({ ...x, other: false }));
    if (s.length > 1 && s.length > max) {
      const rest = s.slice(max - 1);
      s = [...s.slice(0, max - 1), { name: 'Other', other: true, values: categories.map((_, i) => rest.reduce((sum, r) => sum + (r.values[i] || 0), 0)) }];
    }
    return s;
  }, [input, categories, t.chart.seriesMax]);
  const single = series.length === 1;
  const colorOf = (si: number, ci: number) => single ? (ci === highlight ? c.chart['bar-highlight'] : c.chart.bar) : series[si].other ? c.chart.other : c.chart[`series-${si + 1}`];

  const totals = categories.map((_, i) => series.reduce((sum, s) => sum + (s.values[i] || 0), 0));
  const peak = stack && !single ? Math.max(0, ...totals) : Math.max(0, ...series.flatMap((s) => s.values));
  const ticks = niceTicks(peak), top = ticks[ticks.length - 1] || 1;
  const frac = (v: number) => Math.max(0, v) / top;

  useEffect(() => {
    if (t.reduceMotion) { grow.setValue(1); return; }
    grow.setValue(0);
    Animated.timing(grow, { toValue: 1, duration: 500, easing: Easing.bezier(0.32, 0.72, 0, 1), useNativeDriver: false }).start();
  }, [JSON.stringify(series), stack, orientation]); // eslint-disable-line react-hooks/exhaustive-deps

  const label = (ci: number) => single ? `${categories[ci]}: ${format(series[0].values[ci] ?? 0)}`
    : `${categories[ci]}: ${series.map((s) => `${s.name} ${format(s.values[ci] ?? 0)}`).join(', ')}${stack ? `, total ${format(totals[ci])}` : ''}`;
  const caption = [t.text('caption'), { color: t.color.text.secondary }];

  // ---- header ----
  const header = (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: t.space.inline.md }}>
      <View style={{ flex: 1, gap: 2 }}>
        <RNText accessibilityRole="header" style={[t.text('label'), { color: t.color.text.primary }]}>{title}</RNText>
        {subtitle && <RNText style={[t.text('body-sm'), { color: t.color.text.secondary }]}>{subtitle}</RNText>}
      </View>
      <Button label={table ? "Chart" : "Table"} variant="ghost" size="sm" onPress={() => setTable(!table)} accessibilityHint={table ? "Shows the chart again" : "Shows the numbers as a table"} />
    </View>
  );

  // ---- table view ----
  if (table) {
    return (
      <View style={{ gap: t.space.stack.md }}>
        {header}
        <View accessibilityLabel={`${title}, table`}>
          {categories.map((cat, ci) => (
            <View key={cat} accessible accessibilityLabel={label(ci)} style={{ flexDirection: 'row', paddingVertical: t.space.inline.sm, borderBottomWidth: t.borderWidth['1'], borderColor: t.color.border.subtle, gap: t.space.inline.md }}>
              <RNText style={[t.text('body-sm'), { flex: 1, color: t.color.text.primary }]}>{cat}</RNText>
              {series.map((s) => <RNText key={s.name} style={[t.text('body-sm'), { color: t.color.text.primary, fontVariant: ['tabular-nums'] }]}>{single ? '' : `${s.name} `}{format(s.values[ci] ?? 0)}</RNText>)}
            </View>
          ))}
        </View>
      </View>
    );
  }

  // ---- a single bar / segment ----
  const bar = (si: number, ci: number, size: number, last: boolean, thick = BAR) => {
    const v = series[si].values[ci] ?? 0;
    const len = grow.interpolate({ inputRange: [0, 1], outputRange: [0, Math.max(0, size * frac(v) - (stack && si > 0 ? GAP : 0))] });
    const round = !stack || single || last;
    return (
      <Animated.View key={si} style={horizontal
        ? { width: len, height: thick, backgroundColor: colorOf(si, ci), borderTopRightRadius: round ? END : 0, borderBottomRightRadius: round ? END : 0, marginLeft: stack && si > 0 ? GAP : 0, opacity: sel != null && sel !== ci ? 0.45 : 1 }
        : { height: len, width: thick, backgroundColor: colorOf(si, ci), borderTopLeftRadius: round ? END : 0, borderTopRightRadius: round ? END : 0, marginBottom: stack && si > 0 ? GAP : 0, opacity: sel != null && sel !== ci ? 0.45 : 1 }} />
    );
  };

  const slot = plotW / Math.max(1, categories.length);
  const thick = single || stack ? Math.min(BAR, slot * 0.76) : Math.min(BAR, (slot * 0.76 - (series.length - 1) * GAP) / series.length);
  const readout = sel != null && (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.space.inline.md, paddingVertical: t.space.inline.xs }} accessibilityLiveRegion="polite">
      <RNText style={caption}>{categories[sel]}</RNText>
      {series.map((s, si) => (
        <View key={s.name} style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.inline.xs }}>
          <View style={{ width: 12, height: 2, borderRadius: 1, backgroundColor: colorOf(si, sel) }} />
          <RNText style={[t.text('caption'), { color: t.color.text.primary, fontWeight: '600', fontVariant: ['tabular-nums'] }]}>{format(s.values[sel] ?? 0)}</RNText>
          {!single && <RNText style={caption}>{s.name}</RNText>}
        </View>
      ))}
      {stack && !single && <RNText style={[t.text('caption'), { color: t.color.text.primary, fontWeight: '600' }]}>Total {format(totals[sel])}</RNText>}
    </View>
  );
  const legend = !single && (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.space.inline.md }} accessibilityLabel="Legend">
      {series.map((s, si) => (
        <View key={s.name} style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.inline.xs }}>
          <View style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: colorOf(si, 0) }} />
          <RNText style={caption}>{s.name}</RNText>
        </View>
      ))}
    </View>
  );
  const pill = (v: number) => (
    <View style={{ paddingHorizontal: t.space.inline.sm, paddingVertical: 2, borderRadius: 999, backgroundColor: t.color.background.primary }}>
      <RNText style={[t.text('caption'), { color: t.color.text['on-primary'], fontWeight: '600', fontVariant: ['tabular-nums'] }]}>{format(v)}</RNText>
    </View>
  );

  if (horizontal) {
    const rowH = single || stack ? BAR : series.length * 12 + (series.length - 1) * GAP;
    return (
      <View style={{ gap: t.space.stack.md }}>
        {header}
        <View style={{ flexDirection: 'row', gap: t.space.inline.sm }}>
          <View style={{ gap: t.space.inline.sm }}>
            {categories.map((cat, ci) => <RNText key={cat} numberOfLines={1} style={[t.text('body-sm'), { height: rowH, lineHeight: rowH, textAlign: 'right', maxWidth: 140, color: single && ci === highlight ? t.color.text.primary : t.color.text.secondary }]}>{cat}</RNText>)}
          </View>
          <View style={{ flex: 1, gap: t.space.inline.sm }} onLayout={(e: LayoutChangeEvent) => setPlotW(e.nativeEvent.layout.width)}>
            {categories.map((cat, ci) => (
              <Pressable key={cat} onPress={() => setSel(sel === ci ? null : ci)} accessibilityLabel={label(ci)} accessibilityState={{ selected: sel === ci }}
                style={{ minHeight: rowH, flexDirection: stack || single ? 'row' : 'column', alignItems: stack || single ? 'center' : 'flex-start', gap: stack || single ? 0 : GAP }}>
                {series.map((_, si) => bar(si, ci, plotW * 0.82, si === series.length - 1, single || stack ? BAR : 12))}
                {single && ci === highlight && <View style={{ marginLeft: t.space.inline.sm }}>{pill(series[0].values[ci] ?? 0)}</View>}
              </Pressable>
            ))}
          </View>
        </View>
        {readout}
        {legend}
      </View>
    );
  }

  return (
    <View style={{ gap: t.space.stack.md }}>
      {header}
      <View style={{ flexDirection: 'row', gap: t.space.inline.sm, paddingTop: t.space.stack.lg }}>
        {/* y-axis labels */}
        <View style={{ height, minWidth: 24 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          {ticks.map((v) => <RNText key={v} style={[...caption, { position: 'absolute', right: 0, bottom: frac(v) * height - 7, fontVariant: ['tabular-nums'] }]}>{top >= 10000 ? `${Math.round(v / 1000)}K` : v.toLocaleString()}</RNText>)}
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ height, flexDirection: 'row' }} onLayout={(e: LayoutChangeEvent) => setPlotW(e.nativeEvent.layout.width)}>
            {ticks.map((v, i) => <View key={v} pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, bottom: frac(v) * height, height: t.borderWidth['1'], backgroundColor: i === 0 ? t.color.border.default : c.chart.grid }} />)}
            {categories.map((cat, ci) => (
              <Pressable key={cat} onPress={() => setSel(sel === ci ? null : ci)} accessibilityLabel={label(ci)} accessibilityState={{ selected: sel === ci }}
                style={{ flex: 1, height: '100%', alignItems: 'center', justifyContent: 'flex-end' }}>
                {single && ci === highlight && <View style={{ position: 'absolute', bottom: frac(series[0].values[ci] ?? 0) * height + t.space.inline.sm }}>{pill(series[0].values[ci] ?? 0)}</View>}
                <View style={{ flexDirection: stack && !single ? 'column-reverse' : 'row', alignItems: 'flex-end', gap: stack && !single ? 0 : GAP }}>
                  {series.map((_, si) => bar(si, ci, height, si === series.length - 1, thick || BAR))}
                </View>
              </Pressable>
            ))}
          </View>
          <View style={{ flexDirection: 'row', marginTop: t.space.inline.sm }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
            {categories.map((cat, ci) => <RNText key={cat} numberOfLines={1} style={[t.text('caption'), { flex: 1, textAlign: 'center', color: single && ci === highlight ? t.color.text.primary : t.color.text.secondary, fontWeight: single && ci === highlight ? '600' : undefined }]}>{cat}</RNText>)}
          </View>
        </View>
      </View>
      {readout}
      {legend}
    </View>
  );
}
