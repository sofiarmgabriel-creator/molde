# App components (React Native)

The same design system for the phone app: same tokens, themes, icons and behavior as the website, sized for fingers.

## Use it in the app
1. The app needs `react-native-svg`, and the fonts (DM Sans, Syne) loaded, for example with `expo-font`.
2. Wrap the app once in the theme, with the same settings as the website:
```tsx
import { ThemeProvider, Button } from './design-system/components/native';

<ThemeProvider settings={{ theme: 'neon-night', mode: 'dark', roundness: 'pill', motion: 'liquid', iconStyle: 'outline' }}>
  <Button label="Send money" iconAfter="paper-plane-tilt" onPress={send} />
</ThemeProvider>
```
3. After any token or icon change, run `npm run build`. The app reads the generated files in `build/native/`.

## What's here
| File | What it is |
|---|---|
| `theme.tsx` | `ThemeProvider` and `useTheme()`: colors, spacing, type, radius and springs for the chosen theme. Follows the phone's **Reduce motion** setting |
| `Icon.tsx` | Icon, see [components/icon/README.md](../icon/README.md) |
| `Button.tsx` | Button, see [components/button/README.md](../button/README.md) |
| `IconButton.tsx` | Icon button, see [components/icon-button/README.md](../icon-button/README.md) |
| `Text.tsx` · `Heading.tsx` · `Link.tsx` | Typography, see [text](../text/README.md), [heading](../heading/README.md), [link](../link/README.md) |
| `Input.tsx` · `Checkbox.tsx` · `Radio.tsx` · `Switch.tsx` | Form controls, see [input](../input/README.md), [checkbox](../checkbox/README.md), [radio](../radio/README.md), [switch](../switch/README.md) |
| `Badge.tsx` · `Tag.tsx` · `Avatar.tsx` · `Feedback.tsx` (Divider, Spinner, Skeleton) | Small atoms, see `components/<name>/README.md` |
| `FormField.tsx` | Form field, see [form-field](../form-field/README.md) |
| `Select.tsx` · `Menu.tsx` · `OptionSheet.tsx` | Select and Menu, both opening a bottom sheet, see [select](../select/README.md), [menu](../menu/README.md) |
| `Tooltip.tsx` · `Alert.tsx` · `Toast.tsx` | Messages, see [tooltip](../tooltip/README.md), [alert](../alert/README.md), [toast](../toast/README.md) |
| `Card.tsx` · `List.tsx` | Containers, see [card](../card/README.md), [list item](../list-item/README.md) |
| `Tabs.tsx` · `SegmentedControl.tsx` | Switching views, see [tabs](../tabs/README.md), [segmented control](../segmented-control/README.md) |
| `Dialog.tsx` · `Header.tsx` · `TabBar.tsx` | Screens and overlays, see [dialog](../dialog/README.md), [header](../header/README.md), [tab bar](../tab-bar/README.md) |
| `Search.tsx` · `Progress.tsx` | Search and progress, see [search](../search/README.md), [progress](../progress/README.md) |
| `motion.ts` | Shared liquid squash |

## Differences from the web, on purpose
- **Phone sizes only** (40 / 48 / 56), and every button gets a 48×48 tap area.
- **No hover** (there's no mouse) and no keyboard focus ring yet. Add it if the app supports keyboards (iPad, Android tablets).
- **Spinner** is the phone's own (`ActivityIndicator`), so it feels native on iOS and Android.

## Status
Type-checked against React Native 0.76. Tested in the iOS Simulator with Expo. Not yet tried on a real device or with a screen reader.
