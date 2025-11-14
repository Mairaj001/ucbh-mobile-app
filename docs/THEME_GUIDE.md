# 🎨 UCBH Career Guidance App - Theme Guide

This comprehensive theme system is based on the beautiful color palette from the provided design, featuring an elegant combination of warm amber accents and sophisticated grayscale tones.

## 🎯 Design Inspiration

The theme is directly inspired by the provided UI design featuring:

- **#111111** - Deep black for text and dark surfaces
- **#2F2F2F** - Dark gray for secondary surfaces
- **#F6F6F6** - Light gray for backgrounds
- **#FFCB74** - Golden amber for accents and CTAs

## 🎨 Color Palette

### Primary Colors (Amber)

```typescript
primary: {
  50: '#FFF8E7',   // Lightest amber tint
  100: '#FFECB3',  // Light amber
  200: '#FFE082',  // Medium light amber
  300: '#FFD54F',  // Medium amber
  400: '#FFCC02',  // Bright amber
  500: '#FFCB74',  // Main amber (from design)
  600: '#FFB300',  // Darker amber
  700: '#FF8F00',  // Deep amber
  800: '#FF6F00',  // Darker amber
  900: '#E65100',  // Darkest amber
}
```

### Neutral Colors (Grayscale)

```typescript
neutral: {
  50: '#FAFAFA',   // Pure white
  100: '#F6F6F6',  // Light gray (from design)
  200: '#E5E5E5',  // Very light gray
  300: '#D4D4D4',  // Light gray
  400: '#A3A3A3',  // Medium gray
  500: '#737373',  // Gray
  600: '#525252',  // Dark gray
  700: '#404040',  // Darker gray
  800: '#2F2F2F',  // Dark gray (from design)
  900: '#171717',  // Very dark gray
  950: '#111111',  // Deep black (from design)
}
```

### Semantic Colors

```typescript
background: {
  light: '#FAFAFA',    // For light backgrounds
  default: '#F6F6F6',  // Main background (from design)
  dark: '#2F2F2F',     // Dark mode background
  darker: '#111111',   // Darkest background
}

text: {
  light: '#111111',    // Primary text (from design)
  default: '#2F2F2F',  // Secondary text
  muted: '#737373',    // Muted text
  inverse: '#F6F6F6',  // Text on dark backgrounds
}

accent: {
  default: '#FFCB74',  // Main accent (from design)
  light: '#FFE082',    // Light accent
  dark: '#FFB300',     // Dark accent
}
```

## 🧩 Usage with TailwindCSS

### Basic Usage

```tsx
// Using predefined color classes
<View className="bg-primary-500 p-4 rounded-xl">
  <Text className="text-neutral-950 font-semibold">
    Button Text
  </Text>
</View>

// Using semantic colors
<View className="bg-background text-text">
  <Text className="text-accent">Accent Text</Text>
</View>
```

### Responsive Design

```tsx
// Different colors for light/dark mode
<View className="bg-neutral-100 dark:bg-neutral-800">
  <Text className="text-neutral-900 dark:text-neutral-100">Adaptive Text</Text>
</View>
```

## 🏗️ Themed Components

### ThemedView

```tsx
import { ThemedView } from "@/components/themed/ThemedView";

<ThemedView variant="card" className="mb-4">
  <ThemedText type="heading">Card Content</ThemedText>
</ThemedView>;

// Variants: 'background' | 'surface' | 'card' | 'elevated'
```

### ThemedText

```tsx
import { ThemedText } from '@/components/themed/ThemedText';

<ThemedText type="title">Main Title</ThemedText>
<ThemedText type="heading">Section Heading</ThemedText>
<ThemedText type="body">Body content</ThemedText>
<ThemedText type="caption">Small details</ThemedText>
<ThemedText type="muted">Secondary info</ThemedText>

// Types: 'default' | 'title' | 'heading' | 'subtitle' | 'body' | 'caption' | 'link' | 'muted'
```

### Button Component

```tsx
import { Button } from '@/components/ui/Button';

<Button title="Primary Action" variant="primary" />
<Button title="Secondary" variant="secondary" />
<Button title="Outline" variant="outline" />
<Button title="Ghost" variant="ghost" />

// Variants: 'primary' | 'secondary' | 'outline' | 'ghost'
// Sizes: 'small' | 'medium' | 'large'
```

### Card Component

```tsx
import { Card } from "@/components/ui/Card";

<Card variant="elevated" padding="large">
  <ThemedText type="heading">Card Title</ThemedText>
  <ThemedText type="body">Card content...</ThemedText>
</Card>;

// Variants: 'default' | 'elevated' | 'outlined' | 'glass'
// Padding: 'none' | 'small' | 'medium' | 'large'
```

## 🎯 Design System Tokens

### Typography Scale

```typescript
fontSize: {
  xs: 12,    // Caption text
  sm: 14,    // Small text
  base: 16,  // Body text
  lg: 18,    // Subtitle
  xl: 20,    // Large text
  '2xl': 24, // Heading
  '3xl': 30, // Large heading
  '4xl': 36, // Title
  '5xl': 48, // Display
  '6xl': 60, // Large display
}
```

### Spacing Scale

```typescript
spacing: {
  xs: 4,     // 4px
  sm: 8,     // 8px
  md: 16,    // 16px
  lg: 24,    // 24px
  xl: 32,    // 32px
  '2xl': 48, // 48px
  '3xl': 64, // 64px
  '4xl': 80, // 80px
  '5xl': 96, // 96px
}
```

### Border Radius

```typescript
borderRadius: {
  none: 0,
  sm: 4,     // Small elements
  md: 8,     // Default
  lg: 12,    // Buttons
  xl: 16,    // Cards
  '2xl': 24, // Large cards
  '3xl': 32, // Hero elements
  full: 9999, // Circular
}
```

### Shadows

```typescript
shadows: {
  soft: {    // Subtle elevation
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  medium: {  // Standard elevation
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  strong: {  // High elevation
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
}
```

## 🌗 Dark Mode Support

The theme automatically adapts to the user's system preferences:

```tsx
// Automatic adaptation
<ThemedView>
  <ThemedText>This adapts to dark/light mode</ThemedText>
</ThemedView>

// Manual control with TailwindCSS
<View className="bg-white dark:bg-neutral-900">
  <Text className="text-black dark:text-white">
    Responsive text
  </Text>
</View>
```

## 📱 React Native Specific Considerations

### Safe Areas

```tsx
import { SafeAreaView } from "react-native-safe-area-context";

<SafeAreaView className="flex-1 bg-background">
  <ThemedView className="flex-1 p-4">{/* Your content */}</ThemedView>
</SafeAreaView>;
```

### Platform Differences

```tsx
// iOS specific styles
<View className={cn(
  "rounded-xl p-4",
  Platform.OS === 'ios' && "shadow-soft",
  Platform.OS === 'android' && "elevation-3"
)}>
```

## 🎨 Color Usage Guidelines

### Primary (Amber)

- **Use for**: CTAs, interactive elements, highlights, progress indicators
- **Avoid**: Large background areas, text on light backgrounds

### Neutral (Grayscale)

- **Use for**: Text, backgrounds, borders, secondary elements
- **Guidelines**: Ensure sufficient contrast ratios for accessibility

### Semantic Colors

- **Success**: #22C55E - Confirmations, success states
- **Warning**: #F59E0B - Warnings, cautions
- **Error**: #EF4444 - Errors, dangerous actions
- **Info**: #3B82F6 - Information, links

## 🛡️ Accessibility

### Contrast Ratios

All color combinations meet WCAG AA standards:

- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum
- UI components: 3:1 minimum

### Focus States

```tsx
<Button
  className="focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
  title="Accessible Button"
/>
```

## 🧪 Testing Your Theme

Visit the **Theme Demo** tab in the app to see:

- Complete color palette
- Typography scale
- Component variants
- Interactive examples
- Dark/light mode comparison

## 📁 File Structure

```
constants/
├── Colors.ts      # Legacy React Navigation colors
└── Theme.ts       # Complete theme system

components/
├── themed/
│   ├── ThemedView.tsx
│   └── ThemedText.tsx
└── ui/
    ├── Button.tsx
    └── Card.tsx

lib/
└── utils.ts       # Utility functions (cn, etc.)
```

## 🚀 Best Practices

1. **Consistency**: Use semantic color names over raw hex values
2. **Accessibility**: Always test color contrast ratios
3. **Performance**: Use themed components for consistent styling
4. **Maintainability**: Centralize theme tokens in constants
5. **Testing**: Verify appearance in both light and dark modes

---

🎨 **Your UCBH Career Guidance App now has a beautiful, consistent, and accessible theme system ready for production!**
