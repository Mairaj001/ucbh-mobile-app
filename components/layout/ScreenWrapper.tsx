import { cn } from "@/lib/utils";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { RefreshControlProps, ScrollView, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenWrapperProps {
  children: React.ReactNode;

  // Layout options
  scrollable?: boolean;
  fullHeight?: boolean;

  // Safe area configuration
  edges?: ("top" | "bottom" | "left" | "right")[];

  // Styling options
  backgroundColor?: string;
  className?: string;
  style?: ViewStyle;

  // Content styling
  contentContainerStyle?: ViewStyle;
  contentClassName?: string;

  // Header configuration
  showStatusBar?: boolean;
  statusBarStyle?: "auto" | "light" | "dark";

  // Scroll behavior
  showsVerticalScrollIndicator?: boolean;
  keyboardShouldPersistTaps?: "always" | "never" | "handled";

  // Padding configuration
  horizontalPadding?: boolean;
  verticalPadding?: boolean;
  padding?: "none" | "small" | "medium" | "large";

  // Refresh control for pull-to-refresh functionality
  refreshControl?: React.ReactElement<RefreshControlProps>;
}

/**
 * ScreenWrapper - A flexible container component for full-screen content
 *
 * Key Features:
 * - Full height by default (no unwanted bottom spacing)
 * - Configurable safe area edges (defaults to top only)
 * - Optional scrolling with proper height handling
 * - Flexible padding system
 * - Status bar management
 *
 * Usage Examples:
 *
 * // Basic full-height screen (no bottom spacing)
 * <ScreenWrapper>
 *   <YourContent />
 * </ScreenWrapper>
 *
 * // Scrollable screen with custom padding
 * <ScreenWrapper scrollable padding="medium">
 *   <YourScrollableContent />
 * </ScreenWrapper>
 *
 * // Screen with bottom safe area (for navigation bars)
 * <ScreenWrapper edges={["top", "bottom"]}>
 *   <YourContent />
 * </ScreenWrapper>
 */
export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  scrollable = false,
  fullHeight = true,
  edges = ["top"], // Only top edge by default to avoid bottom spacing
  backgroundColor,
  className,
  style,
  contentContainerStyle,
  contentClassName,
  showStatusBar = false,
  statusBarStyle = "auto",
  showsVerticalScrollIndicator = false,
  keyboardShouldPersistTaps = "handled",
  horizontalPadding = true,
  verticalPadding = false,
  padding = "none",
  refreshControl,
}) => {
  // const colorScheme = useColorScheme(); // Reserved for future use

  // Determine padding classes based on props
  const getPaddingClasses = () => {
    if (padding === "none") return "";

    const paddingMap = {
      small: "p-3",
      medium: "p-4",
      large: "p-6",
    };

    let classes = "";

    if (horizontalPadding && verticalPadding) {
      classes = paddingMap[padding] || paddingMap.medium;
    } else if (horizontalPadding) {
      const horizontalMap = {
        small: "px-3",
        medium: "px-4",
        large: "px-6",
      };
      classes = horizontalMap[padding] || horizontalMap.medium;
    } else if (verticalPadding) {
      const verticalMap = {
        small: "py-3",
        medium: "py-4",
        large: "py-6",
      };
      classes = verticalMap[padding] || verticalMap.medium;
    }

    return classes;
  };

  const paddingClasses = getPaddingClasses();

  // Base container classes - ensure full height
  const containerClasses = cn("flex-1", fullHeight && "h-full", className);

  // Content classes for scrollable content
  const contentClasses = cn(paddingClasses, contentClassName);

  // Content container style for ScrollView - ensure full height
  const scrollViewContentStyle = {
    flexGrow: 1,
    minHeight: fullHeight ? ("100%" as const) : undefined,
    ...contentContainerStyle,
  };

  // Ensure minimum height for centering content
  const shouldUseMinHeight = contentContainerStyle?.minHeight;
  if (shouldUseMinHeight && scrollViewContentStyle.minHeight === "100%") {
    scrollViewContentStyle.minHeight = "100%";
  }

  return (
    <SafeAreaView
      edges={edges}
      className={containerClasses}
      style={[
        backgroundColor && { backgroundColor },
        { flex: 1 }, // Ensure full height
        style,
      ]}
    >
      {/* Status Bar */}
      {showStatusBar && (
        <StatusBar style={statusBarStyle} backgroundColor={backgroundColor} />
      )}

      {/* Content Container */}
      {scrollable ? (
        <ScrollView
          className="flex-1"
          contentContainerStyle={scrollViewContentStyle}
          showsVerticalScrollIndicator={showsVerticalScrollIndicator}
          keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          bounces={true}
          overScrollMode="auto"
          refreshControl={refreshControl}
          style={{ flex: 1 }} // Ensure ScrollView takes full height
        >
          <View className={contentClasses}>{children}</View>
        </ScrollView>
      ) : (
        <View
          className={cn("flex-1", contentClasses)}
          style={{ flex: 1 }} // Ensure View takes full height
        >
          {children}
        </View>
      )}
    </SafeAreaView>
  );
};

/**
 * Convenience component for scrollable screens
 * Automatically sets scrollable={true}
 */
export const ScrollableScreen: React.FC<
  Omit<ScreenWrapperProps, "scrollable">
> = (props) => <ScreenWrapper {...props} scrollable={true} />;

/**
 * Convenience component for static (non-scrollable) screens
 * Automatically sets scrollable={false}
 */
export const StaticScreen: React.FC<Omit<ScreenWrapperProps, "scrollable">> = (
  props
) => <ScreenWrapper {...props} scrollable={false} />;

/**
 * Header-specific wrapper for screens with custom headers
 * Removes safe area edges to avoid spacing conflicts with custom headers
 */
interface HeaderScreenWrapperProps extends Omit<ScreenWrapperProps, "edges"> {
  hasCustomHeader?: boolean;
}

export const HeaderScreenWrapper: React.FC<HeaderScreenWrapperProps> = ({
  hasCustomHeader = true,
  ...props
}) => (
  <ScreenWrapper
    {...props}
    edges={hasCustomHeader ? [] : ["top"]} // No edges for custom headers to avoid any safe area spacing
  />
);

/**
 * Full height wrapper with no safe area edges
 * Perfect for immersive content that should extend to all edges
 */
export const FullHeightScreen: React.FC<Omit<ScreenWrapperProps, "edges">> = (
  props
) => <ScreenWrapper {...props} edges={[]} />;

/**
 * Bottom safe area wrapper for screens that need bottom spacing
 * Useful for screens with navigation bars or home indicators
 */
export const BottomSafeScreen: React.FC<Omit<ScreenWrapperProps, "edges">> = (
  props
) => <ScreenWrapper {...props} edges={["top", "bottom"]} />;

export default ScreenWrapper;
