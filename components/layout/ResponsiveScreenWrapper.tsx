import { useColorScheme } from "@/hooks/useColorScheme";
import { cn } from "@/lib/utils";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Dimensions, ScrollView, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ResponsiveScreenWrapperProps {
  children: React.ReactNode;

  // Layout options
  centerContent?: boolean;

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
  padding?: "none" | "small" | "medium" | "large";

  // Responsive options
  maxWidth?: number;
  enableAutomaticScrolling?: boolean;
}

export const ResponsiveScreenWrapper: React.FC<
  ResponsiveScreenWrapperProps
> = ({
  children,
  centerContent = false,
  edges = ["top", "bottom"],
  backgroundColor,
  className,
  style,
  contentContainerStyle,
  contentClassName,
  showStatusBar = true,
  statusBarStyle = "auto",
  showsVerticalScrollIndicator = false,
  keyboardShouldPersistTaps = "handled",
  padding = "medium",
  maxWidth = 400,
  enableAutomaticScrolling = true,
}) => {
  const colorScheme = useColorScheme();
  const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

  // Determine if content should be scrollable based on screen size
  const isSmallScreen = screenHeight < 700;
  const shouldScroll =
    enableAutomaticScrolling && (isSmallScreen || !centerContent);

  // Determine padding classes based on props
  const getPaddingClasses = () => {
    if (padding === "none") return "";

    const paddingMap = {
      small: "p-3",
      medium: "p-4",
      large: "p-6",
    };

    return paddingMap[padding] || paddingMap.medium;
  };

  const paddingClasses = getPaddingClasses();

  // Container classes
  const containerClasses = cn("flex-1", className);

  // Content classes
  const contentClasses = cn(
    paddingClasses,
    centerContent && !shouldScroll && "justify-center items-center",
    contentClassName
  );

  // Content container style for ScrollView
  const scrollViewContentStyle: ViewStyle = {
    flexGrow: 1,
    ...(centerContent && {
      justifyContent: "center",
      minHeight: screenHeight - 100, // Account for safe areas
    }),
    ...contentContainerStyle,
  };

  // Content wrapper style for centering
  const contentWrapperStyle: ViewStyle = {
    maxWidth: Math.min(maxWidth, screenWidth - 32), // Account for padding
    width: "100%",
    alignSelf: "center",
  };

  return (
    <SafeAreaView
      edges={edges}
      className={containerClasses}
      style={[backgroundColor && { backgroundColor }, style]}
    >
      {/* Status Bar */}
      {showStatusBar && (
        <StatusBar style={statusBarStyle} backgroundColor={backgroundColor} />
      )}

      {/* Content Container */}
      {shouldScroll ? (
        <ScrollView
          className="flex-1"
          contentContainerStyle={scrollViewContentStyle}
          showsVerticalScrollIndicator={showsVerticalScrollIndicator}
          keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          bounces={true}
          overScrollMode="auto"
          automaticallyAdjustKeyboardInsets={true}
        >
          <View style={contentWrapperStyle}>
            <View className={contentClasses}>{children}</View>
          </View>
        </ScrollView>
      ) : (
        <View className={cn("flex-1", contentClasses)}>
          <View style={[contentWrapperStyle, { flex: 1 }]}>{children}</View>
        </View>
      )}
    </SafeAreaView>
  );
};

// Convenience component for language selection and similar screens
export const CenteredResponsiveScreen: React.FC<
  Omit<ResponsiveScreenWrapperProps, "centerContent">
> = (props) => <ResponsiveScreenWrapper {...props} centerContent={true} />;

export default ResponsiveScreenWrapper;
