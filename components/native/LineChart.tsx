// Line chart for the app. Spec: components/line-chart/README.md (the same rules as the web chart.js renderLineChart).
//   <LineChart title="Balance" subtitle="Last 12 months"
//     categories={['Jan', 'Feb', …]}
//     series={[{ name: 'Balance', values: [3200, 3400, …] }]} format={(v) => `€${v}`} />
//   Several series: series={[{ name: 'Food', values }, { name: 'Bills', values }]}; a missing value is null (the line breaks).
// One series = the primary line with a soft area wash, the last value in a pill, no legend.
// Several = the theme's series colors in order, with a legend; past the theme's count they fold into "Other".
// Touch and drag along the chart to read the values (announced); "Table" shows every number as a list.
// Screen readers: the chart is one "adjustable" element; swipe up / down moves through the points.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, GestureResponderEvent, LayoutChangeEvent, Text as RNText, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Button } from './Button';
import { useTheme, alpha } from './theme';

export type LineSeries = { name: string; values: (number | null)[] };
export type LineChartProps = {
  title: string;
  subtitle?: string;
  categories: string[];
  series: LineSeries[];
  /** The soft wash under the line. On for one series, off for several (they'd overlap). */
  area?: boolean;
  /** Start the axis at 0. Otherwise it starts at a clean number just below the lowest value. */
  zero?: boolean;
  format?: (v: number) => string;
  height?: number;
};

const DOT = 10, RING = 2;

// Axis range that fits the data (the same as the web niceRange)
function niceRange(min: number, max: number, zero?: boolean, count = 4) {
  if (zero || (min >= 0 && min < (max - min) * 0.5)) min = Math.min(0, min);
  if (max === min) max = min + 1;
  const raw = (max - min) / count, mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw)!;
  const lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step;
  return Array.from({ length: Math.round((hi - lo) / step) + 1 }, (_, i) => +(lo + i * step).toFixed(10));
}

export function LineChart({ title, subtitle, categories, series: input, area, zero, format = (v) => v.toLocaleString(), height = 160 }: LineChartProps) {
  const t = useTheme();
  const c = t.color as any;
  const [table, setTable] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const [w, setW] = useState(0);
  const draw = useRef(new Animated.Value(0)).current;
  const n = categories.length;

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
  const wash = area ?? single;
  const colorOf = (si: number) => single ? c.chart['series-1'] : series[si].other ? c.chart.other : c.chart[`series-${si + 1}`];

  const all = series.flatMap((s) => s.values).filter((v): v is number => v != null);
  const ticks = niceRange(Math.min(...all), Math.max(...all), zero);
  const lo = ticks[0], hi = ticks[ticks.length - 1];
  const yOf = (v: number) => height - ((v - lo) / (hi - lo)) * height;   // px from the top
  const xOf = (i: number) => (n > 1 ? (i / (n - 1)) * w : w / 2);
  const compact = Math.max(Math.abs(lo), Math.abs(hi)) >= 10000;

  useEffect(() => {
    if (t.reduceMotion) { draw.setValue(1); return; }
    draw.setValue(0);
    Animated.timing(draw, { toValue: 1, duration: 1000, easing: Easing.bezier(0.32, 0.72, 0, 1), useNativeDriver: false }).start();
  }, [JSON.stringify(series)]); // eslint-disable-line react-hooks/exhaustive-deps

  const label = (i: number) => `${categories[i]}: ${series.map((s) => `${single ? '' : s.name + ' '}${s.values[i] == null ? 'no value' : format(s.values[i] as number)}`).join(', ')}`;
  const caption = [t.text('caption'), { color: t.color.text.secondary }];

  // ---- header ----
  const header = (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: t.space.inline.md }}>
      <View style={{ flex: 1, gap: 2 }}>
        <RNText accessibilityRole="header" style={[t.text('label'), { color: t.color.text.primary }]}>{title}</RNText>
        {subtitle && <RNText style={[t.text('body-sm'), { color: t.color.text.secondary }]}>{subtitle}</RNText>}
      </View>
      <Button label={table ? 'Chart' : 'Table'} variant="ghost" size="sm" onPress={() => setTable(!table)} accessibilityHint={table ? 'Shows the chart again' : 'Shows the numbers as a table'} />
    </View>
  );

  // ---- table view ----
  if (table) {
    return (
      <View style={{ gap: t.space.stack.md }}>
        {header}
        <View accessibilityLabel={`${title}, table`}>
          {categories.map((cat, i) => (
            <View key={cat} accessible accessibilityLabel={label(i)} style={{ flexDirection: 'row', paddingVertical: t.space.inline.sm, borderBottomWidth: t.borderWidth['1'], borderColor: t.color.border.subtle, gap: t.space.inline.md }}>
              <RNText style={[t.text('body-sm'), { flex: 1, color: t.color.text.primary }]}>{cat}</RNText>
              {series.map((s) => <RNText key={s.name} style={[t.text('body-sm'), { color: t.color.text.primary, fontVariant: ['tabular-nums'] }]}>{single ? '' : `${s.name} `}{s.values[i] == null ? '–' : format(s.values[i] as number)}</RNText>)}
            </View>
          ))}
        </View>
      </View>
    );
  }

  // ---- the lines: split at missing values, so a gap isn't drawn as a straight line across ----
  const runs = (s: LineSeries) => {
    const out: [number, number][][] = [[]];
    s.values.forEach((v, i) => { if (v == null) { if (out[out.length - 1].length) out.push([]); } else out[out.length - 1].push([xOf(i), yOf(v)]); });
    return out.filter((r) => r.length);
  };
  const lastIndex = (s: LineSeries) => { let i = s.values.length - 1; while (i >= 0 && s.values[i] == null) i--; return i; };

  // Touch: the nearest point to the finger
  const pick = (e: GestureResponderEvent) => { if (w > 0) setSel(Math.max(0, Math.min(n - 1, Math.round((e.nativeEvent.locationX / w) * (n - 1))))); };
  const step = (d: number) => setSel((s) => Math.max(0, Math.min(n - 1, (s ?? n - 1) + d)));

  // x labels: about one per 64pt, counted back from the latest point
  const every = Math.max(1, Math.ceil(n / Math.max(3, Math.min(7, Math.floor(w / 64) || 4))));

  const dot = (x: number, y: number, color: string, key: string) => (
    <View key={key} pointerEvents="none" style={{ position: 'absolute', left: x - DOT / 2 - RING, top: y - DOT / 2 - RING, width: DOT + RING * 2, height: DOT + RING * 2, borderRadius: DOT, borderWidth: RING, borderColor: t.color.background.surface, backgroundColor: color }} />
  );

  const s0 = series[0], last0 = lastIndex(s0);
  const readout = sel != null && (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.space.inline.md, paddingVertical: t.space.inline.xs }} accessibilityLiveRegion="polite">
      <RNText style={caption}>{categories[sel]}</RNText>
      {series.map((s, si) => (
        <View key={s.name} style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.inline.xs }}>
          <View style={{ width: 12, height: 2, borderRadius: 1, backgroundColor: colorOf(si) }} />
          <RNText style={[t.text('caption'), { color: t.color.text.primary, fontWeight: '600', fontVariant: ['tabular-nums'] }]}>{s.values[sel] == null ? '–' : format(s.values[sel] as number)}</RNText>
          {!single && <RNText style={caption}>{s.name}</RNText>}
        </View>
      ))}
    </View>
  );
  const legend = !single && (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.space.inline.md }} accessibilityLabel="Legend">
      {series.map((s, si) => (
        <View key={s.name} style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.inline.xs }}>
          <View style={{ width: 12, height: 2, borderRadius: 1, backgroundColor: colorOf(si) }} />
          <RNText style={caption}>{s.name}</RNText>
        </View>
      ))}
    </View>
  );

  return (
    <View style={{ gap: t.space.stack.md }}>
      {header}
      <View style={{ flexDirection: 'row', gap: t.space.inline.sm, paddingTop: t.space.stack.lg }}>
        {/* y-axis labels */}
        <View style={{ height, minWidth: 24 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          {ticks.map((v) => <RNText key={v} style={[...caption, { position: 'absolute', right: 0, top: yOf(v) - 7, fontVariant: ['tabular-nums'] }]}>{compact ? `${Math.round(v / 1000)}K` : v.toLocaleString()}</RNText>)}
        </View>
        <View style={{ flex: 1 }}>
          <View
            style={{ height }}
            onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)}
            onStartShouldSetResponder={() => true}
            onMoveShouldSetResponder={() => true}
            onResponderTerminationRequest={() => true}
            onResponderGrant={pick}
            onResponderMove={pick}
            accessible
            accessibilityRole="adjustable"
            accessibilityLabel={`${title}, line chart, ${n} points from ${categories[0]} to ${categories[n - 1]}`}
            accessibilityValue={{ text: label(sel ?? n - 1) }}
            accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
            onAccessibilityAction={(e) => step(e.nativeEvent.actionName === 'increment' ? 1 : -1)}
          >
            {/* gridlines: hairlines, the zero line one step stronger */}
            {ticks.map((v) => <View key={v} pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: yOf(v), height: t.borderWidth['1'], backgroundColor: v === 0 ? t.color.border.default : c.chart.grid }} />)}
            {w > 0 && (
              // the lines draw in from the left: a window that opens over the full drawing
              <Animated.View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, height, overflow: 'hidden', width: draw.interpolate({ inputRange: [0, 1], outputRange: [0, w + DOT] }) }}>
                <Svg width={w} height={height} style={{ overflow: 'visible' }}>
                  {series.map((s, si) => runs(s).map((run, ri) => {
                    const d = run.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
                    return (
                      <React.Fragment key={`${si}-${ri}`}>
                        {wash && <Path d={`${d} L${run[run.length - 1][0]} ${height} L${run[0][0]} ${height} Z`} fill={alpha(colorOf(si), 0.1)} />}
                        <Path d={d} stroke={colorOf(si)} strokeWidth={2} fill="none" strokeLinejoin="round" strokeLinecap="round" />
                      </React.Fragment>
                    );
                  }))}
                </Svg>
              </Animated.View>
            )}
            {/* the last point of each series */}
            {w > 0 && series.map((s, si) => { const i = lastIndex(s); return i >= 0 && sel == null ? dot(xOf(i), yOf(s.values[i] as number), colorOf(si), `end-${si}`) : null; })}
            {/* one series: its last value in a pill, above and to the left of the point */}
            {w > 0 && single && last0 >= 0 && sel == null && (
              <View pointerEvents="none" style={{ position: 'absolute', right: w - xOf(last0) - t.space.inline.sm, bottom: height - yOf(s0.values[last0] as number) + t.space.inline.md, paddingHorizontal: t.space.inline.sm, paddingVertical: 2, borderRadius: 999, backgroundColor: t.color.background.primary }}>
                <RNText style={[t.text('caption'), { color: t.color.text['on-primary'], fontWeight: '600', fontVariant: ['tabular-nums'] }]}>{format(s0.values[last0] as number)}</RNText>
              </View>
            )}
            {/* the selected point: a crosshair and a dot on every line */}
            {w > 0 && sel != null && (
              <>
                <View pointerEvents="none" style={{ position: 'absolute', top: 0, bottom: 0, left: xOf(sel), width: t.borderWidth['1'], backgroundColor: t.color.border.strong }} />
                {series.map((s, si) => s.values[sel] == null ? null : dot(xOf(sel), yOf(s.values[sel] as number), colorOf(si), `sel-${si}`))}
              </>
            )}
          </View>
          {/* x labels */}
          <View style={{ height: 18, marginTop: t.space.inline.sm }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
            {w > 0 && categories.map((cat, i) => (n - 1 - i) % every ? null : (
              <RNText key={cat} numberOfLines={1} style={[...caption, { position: 'absolute', width: 64, left: i === n - 1 ? w - 64 : xOf(i) - 32, textAlign: i === n - 1 ? 'right' : 'center' }]}>{cat}</RNText>
            ))}
          </View>
        </View>
      </View>
      {readout}
      {legend}
    </View>
  );
}
