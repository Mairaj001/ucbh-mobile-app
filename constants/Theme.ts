/**
 * UCBH Career Guidance App - Theme Constants
 * 
 * This file contains the complete theme system based on the provided design.
 * Colors extracted from the beautiful UI design with the exact palette:
 * - #111111 (Deep Black)
 * - #2F2F2F (Dark Gray) 
 * - #F6F6F6 (Light Gray)
 * - #FFCB74 (Golden Amber)
 */

// Core color palette from the design
export const Colors = {
  // Primary amber palette
  primary: {
    50: '#FFF8E7',   // Lightest amber tint
    100: '#FFECB3',  // Light amber
    200: '#FFE082',  // Medium light amber
    300: '#FFD54F',  // Medium amber
    400: '#FFCC02',  // Bright amber
    500: '#FFCB74',  // Main amber (from image)
    600: '#FFB300',  // Darker amber
    700: '#FF8F00',  // Deep amber
    800: '#FF6F00',  // Darker amber
    900: '#E65100',  // Darkest amber
  },

  // Neutral palette
  neutral: {
    50: '#FAFAFA',   // Pure white
    100: '#F6F6F6',  // Light gray (from image)
    200: '#E5E5E5',  // Very light gray
    300: '#D4D4D4',  // Light gray
    400: '#A3A3A3',  // Medium gray
    500: '#737373',  // Gray
    600: '#525252',  // Dark gray
    700: '#404040',  // Darker gray
    800: '#2F2F2F',  // Dark gray (from image)
    900: '#171717',  // Very dark gray
    950: '#111111',  // Deep black (from image)
  },

  // Semantic colors
  background: {
    light: '#FAFAFA',    // neutral-50
    default: '#F6F6F6',  // neutral-100 (from image)
    dark: '#2F2F2F',     // neutral-800 (from image)
    darker: '#111111',   // neutral-950 (from image)
  },

  surface: {
    light: '#FFFFFF',    // Pure white
    default: '#F6F6F6',  // neutral-100
    dark: '#2F2F2F',     // neutral-800
    darker: '#111111',   // neutral-950
  },

  text: {
    light: '#111111',    // neutral-950 for light mode
    default: '#2F2F2F',  // neutral-800
    muted: '#737373',    // neutral-500
    inverse: '#F6F6F6',  // neutral-100 for dark backgrounds
  },

  accent: {
    default: '#FFCB74',  // Main amber (from image)
    light: '#FFE082',    // primary-200
    dark: '#FFB300',     // primary-600
  },

  // Status colors
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
} as const;

// Typography scale
export const Typography = {
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
    '6xl': 60,
  },
  
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

// Spacing system
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
  '4xl': 80,
  '5xl': 96,
} as const;

// Border radius
export const BorderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
} as const;

// Shadows for React Native
export const Shadows = {
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  strong: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
} as const;

// Theme variants
export const Themes = {
  light: {
    background: Colors.background.light,
    surface: Colors.surface.light,
    text: Colors.text.light,
    textMuted: Colors.text.muted,
    primary: Colors.primary[500],
    accent: Colors.accent.default,
    border: Colors.neutral[200],
  },
  dark: {
    background: Colors.background.dark,
    surface: Colors.surface.dark,
    text: Colors.text.inverse,
    textMuted: Colors.neutral[400],
    primary: Colors.primary[400],
    accent: Colors.accent.light,
    border: Colors.neutral[700],
  },
} as const;

// Common component styles
export const ComponentStyles = {
  button: {
    primary: {
      backgroundColor: Colors.primary[500],
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      ...Shadows.soft,
    },
    secondary: {
      backgroundColor: Colors.neutral[100],
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      borderWidth: 1,
      borderColor: Colors.neutral[300],
    },
    outline: {
      backgroundColor: 'transparent',
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      borderWidth: 2,
      borderColor: Colors.primary[500],
    },
  },
  
  card: {
    default: {
      backgroundColor: Colors.surface.light,
      borderRadius: BorderRadius['2xl'],
      padding: Spacing.lg,
      ...Shadows.soft,
    },
    elevated: {
      backgroundColor: Colors.surface.light,
      borderRadius: BorderRadius['2xl'],
      padding: Spacing.lg,
      ...Shadows.medium,
    },
  },
  
  input: {
    default: {
      backgroundColor: Colors.surface.light,
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      borderWidth: 1,
      borderColor: Colors.neutral[300],
      fontSize: Typography.fontSize.base,
    },
    focused: {
      borderColor: Colors.primary[500],
      borderWidth: 2,
      ...Shadows.soft,
    },
  },
} as const;

// Utility functions
export const getThemeColors = (isDark: boolean) => {
  return isDark ? Themes.dark : Themes.light;
};

export const hexToRgba = (hex: string, alpha: number = 1): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// Export everything as default for easy importing
export default {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  Themes,
  ComponentStyles,
  getThemeColors,
  hexToRgba,
};
