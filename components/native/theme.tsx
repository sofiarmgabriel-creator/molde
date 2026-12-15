// The app's theme: the same settings as the website (palette, mode, roundness, motion, icon style, surface),
// read from the generated files in build/native (npm run build). Components ask useTheme() for roles,
// never for raw values, exactly like the web components use CSS variables.
//
//   <ThemeProvider settings={{ theme: 'neon-night', mode: 'dark', roundness: 'pill' }}>
//     <App />
//   </ThemeProvider>
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo, Platform, TextStyle } from 'react-native';
import base from '../../build/native/tokens.js';
import mobile from '../../build/native/tokens.mobile.js';
import options from '../../build/native/options.js';
import themes from '../../build/native/themes/index.js';

export type Palette = 'violet-dusk' | 'sunset-heat' | 'electric-blue' | 'blue-orange' | 'indigo-olive' | 'neon-night' | 'solar' | 'bluechip' | 'ember';
export type ThemeSettings = {
  theme: Palette;
  mode: 'light' | 'dark';
  roundness: keyof typeof options.roundness;
  motion: Exclude<keyof typeof options.motion, 'reduced'>;
  iconStyle: 'outline' | 'filled';
  /** The material of cards, dialogs and sheets. 'theme' = the palette's own default. */
  surface: 'theme' | Exclude<keyof typeof options.surface, 'reduced'>;
};
export type TypeRole = keyof typeof mobile.type;
export type Spring = { stiffness: number; damping: number; mass: number };

export const DEFAULT_SETTINGS: ThemeSettings = {
  theme: 'violet-dusk', mode: 'light', roundness: 'round', motion: 'liquid-weighty', iconStyle: 'outline', surface: 'theme',
};

/** An elevation level (0–5) as a React Native shadow, from the shadow tokens (uses the larger, softer layer). */
function elevation(level: 0 | 1 | 2 | 3 | 4 | 5) {
  const layers = (base.shadow as Record<string, { color: string; offsetY: string; blur: string }[]>)[String(level)] || [];
  const l = layers[layers.length - 1];
  if (!l) return {};
  const hex = l.color.slice(0, 7), alpha = parseInt(l.color.slice(7, 9) || 'ff', 16) / 255;
  return { shadowColor: hex, shadowOpacity: alpha * 2, shadowRadius: parseFloat(l.blur) / 2, shadowOffset: { width: 0, height: parseFloat(l.offsetY) }, elevation: level * 2 };
}

/** A type role as a React Native text style. Line height and letter spacing become pixels. */
function textStyle(role: TypeRole): TextStyle {
  const t = mobile.type[role];
  return {
    // The app must load these fonts (e.g. with expo-font), otherwise the system font shows.
    // Web-only names like ui-monospace become the phone's own monospace font.
    fontFamily: t.fontFamily[0] === 'ui-monospace' ? Platform.select({ ios: 'Menlo', default: 'monospace' }) : t.fontFamily[0],
    fontSize: t.fontSize,
    fontWeight: String(t.fontWeight) as TextStyle['fontWeight'],
    lineHeight: Math.round(t.fontSize * t.lineHeight),
    letterSpacing: t.fontSize * parseFloat(t.letterSpacing),
  };
}

/** A color with an opacity (0–1) as #RRGGBBAA. */
export const alpha = (hex: string, a: number) => hex.slice(0, 7) + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');

type SurfaceName = Exclude<ThemeSettings['surface'], 'theme'>;
type SurfaceSpec = { 'fill-opacity': number; blur: number; 'border-width': number; 'border-opacity': number; 'highlight-opacity': number };

/** The surface material as React Native styles. Phones can't blur what's behind a plain View, so a glass
 *  fill stays at least 90% opaque unless the app wraps it in a blur view (expo-blur) using `surface.blur`. */
function makeSurface(name: SurfaceName, mode: ThemeSettings['mode'], colors: any, reduceTransparency: boolean) {
  const spec = (reduceTransparency ? options.surface.reduced : options.surface[name]) as unknown as SurfaceSpec;
  const fillOpacity = spec.blur > 0 ? Math.max(spec['fill-opacity'], 0.9) : spec['fill-opacity'];
  const soft = name === 'soft' && !reduceTransparency;
  const edge = name === 'glass' && !reduceTransparency ? (base as any).color.white : colors.text.primary;
  const edgeOpacity = spec['border-opacity'] * (mode === 'dark' && name === 'glass' ? 0.35 : 1);
  const look = (fill: string, level: 1 | 5) => ({
    backgroundColor: alpha(fill, fillOpacity),
    borderWidth: spec['border-width'],
    borderColor: alpha(edge, edgeOpacity),
    ...elevation(name === 'flat' && level === 1 ? 0 : level),
  });
  return {
    name: reduceTransparency ? 'reduced' : name,
    /** Blur radius for an optional blur view behind glass (0 = none). */
    blur: reduceTransparency ? 0 : spec.blur,
    card: look(soft ? colors.background.page : colors.background.surface, 1),
    raised: look(soft ? colors.background.page : colors.background['surface-raised'], 5),
  };
}

function makeTheme(s: ThemeSettings, reduceMotion: boolean, reduceTransparency = false) {
  const colors = themes[`${s.theme}-${s.mode}` as keyof typeof themes].color;
  const motion = options.motion[s.motion];
  const surfaceName = (s.surface === 'theme' ? options.paletteSurface[s.theme] : s.surface) as SurfaceName;
  return {
    settings: s,
    color: colors,
    space: mobile.space,
    size: base.size,
    borderWidth: base['border-width'],
    focusRing: base['focus-ring'],
    duration: base.duration,
    radius: options.roundness[s.roundness],
    text: (role: TypeRole) => textStyle(role),
    elevation,
    iconStyle: s.iconStyle,
    /** Ready-made styles for the theme's surface: t.surface.card (cards), t.surface.raised (dialogs, sheets). */
    surface: makeSurface(surfaceName, s.mode, colors, reduceTransparency),
    /** Charts: how many distinct series colors this theme has (t.color.chart['series-1'…'series-6']); the rest fold into "Other". */
    chart: { seriesMax: Number((themes as any)[`${s.theme}-${s.mode}`]?.chart?.['series-max'] ?? 6) },
    reduceMotion,
    /** Springs for each motion job. With Reduce motion on, components skip movement and keep color changes. */
    motion: {
      move: motion.move.spring as Spring,
      feedback: motion.feedback.spring as Spring,
      celebrate: motion.celebrate.spring as Spring,
    },
  };
}
export type Theme = ReturnType<typeof makeTheme>;

const ThemeContext = createContext<Theme>(makeTheme(DEFAULT_SETTINGS, false));

export function ThemeProvider({ settings, children }: { settings?: Partial<ThemeSettings>; children: React.ReactNode }) {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [reduceTransparency, setReduceTransparency] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    AccessibilityInfo.isReduceTransparencyEnabled?.().then(setReduceTransparency);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    const sub2 = AccessibilityInfo.addEventListener('reduceTransparencyChanged', setReduceTransparency);
    return () => { sub.remove(); sub2.remove(); };
  }, []);
  const s = { ...DEFAULT_SETTINGS, ...settings };
  const theme = useMemo(() => makeTheme(s, reduceMotion, reduceTransparency),
    [s.theme, s.mode, s.roundness, s.motion, s.iconStyle, s.surface, reduceMotion, reduceTransparency]); // eslint-disable-line react-hooks/exhaustive-deps
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);

/** Set by Card and Dialog: list rows inside a container round their highlight to match it (concentric corners). */
export const InContainer = React.createContext(false);

/** Recolors everything inside to one "on" color: text, lines, and Secondary/Ghost buttons. Used by the bold
 *  cards that change their own color (Tinted, Inverse, Photo), the same way the web card does. */
export function OnColor({ color, children }: { color: string; children: React.ReactNode }) {
  const t = useTheme();
  const value = useMemo(() => ({
    ...t,
    color: {
      ...t.color,
      text: { ...t.color.text, primary: color, secondary: alpha(color, 0.8) },
      border: { ...t.color.border, subtle: alpha(color, 0.18), default: alpha(color, 0.32), strong: alpha(color, 0.6) },
      background: { ...t.color.background, hover: alpha(color, 0.1), pressed: alpha(color, 0.16) },
    },
  }), [t, color]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
