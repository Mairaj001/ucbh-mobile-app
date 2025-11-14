/**
 * Legacy Colors for React Navigation compatibility
 * Updated to use the new UCBH theme colors from Theme.ts
 */

import { Colors as ThemeColors } from './Theme';

const tintColorLight = ThemeColors.primary[500]; // #FFCB74
const tintColorDark = ThemeColors.primary[400];  // #FFCC02

export const Colors = {
  light: {
    text: ThemeColors.text.light,           // #111111
    background: ThemeColors.background.default,  // #F6F6F6
    tint: tintColorLight,                   // #FFCB74
    icon: ThemeColors.neutral[500],         // #737373
    tabIconDefault: ThemeColors.neutral[500],     // #737373
    tabIconSelected: tintColorLight,        // #FFCB74
  },
  dark: {
    text: ThemeColors.text.inverse,         // #F6F6F6
    background: ThemeColors.background.dark,      // #2F2F2F
    tint: tintColorDark,                    // #FFCC02
    icon: ThemeColors.neutral[400],         // #A3A3A3
    tabIconDefault: ThemeColors.neutral[400],     // #A3A3A3
    tabIconSelected: tintColorDark,         // #FFCC02
  },
};
