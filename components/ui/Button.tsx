import { Colors, Shadows } from "@/constants/Theme";
import { cn } from "@/lib/utils";
import {
  Pressable,
  Text,
  ViewStyle,
  type PressableProps,
  type TextStyle,
} from "react-native";

export type ButtonProps = PressableProps & {
  title: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "small" | "medium" | "large";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  textClassName?: string;
};

export function Button({
  title,
  variant = "primary",
  size = "medium",
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  textClassName,
  disabled,
  style,
  ...props
}: ButtonProps) {
 

  const getButtonStyle = () => {
    const baseStyle = {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      justifyContent: "center" as const,
      borderRadius: 12,
    };

    const sizeStyles = {
      small: { paddingVertical: 8, paddingHorizontal: 16 },
      medium: { paddingVertical: 12, paddingHorizontal: 20 },
      large: { paddingVertical: 16, paddingHorizontal: 24 },
    };

    const variantStyles = {
      primary: {
        backgroundColor: Colors.primary[500],
        ...Shadows.soft,
      },
      secondary: {
        backgroundColor:
           Colors.neutral[100],
        borderWidth: 1,
        borderColor:
         Colors.neutral[300],
      },
      outline: {
        backgroundColor: "transparent",
        borderWidth: 2,
        borderColor: Colors.primary[500],
      },
      ghost: {
        backgroundColor: "transparent",
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      opacity: disabled || isLoading ? 0.6 : 1,
    };
  };

  const getTextColor = () => {
    if (disabled || isLoading) {
      return  Colors.neutral[400];
    }

    switch (variant) {
      case "primary":
        return Colors.neutral[950]; // Dark text on amber background
      case "secondary":
        return  Colors.text.light;
      case "outline":
        return Colors.primary[500];
      case "ghost":
        return  Colors.text.light;
      default:
        return Colors.neutral[950];
    }
  };

  const getTextStyle = (): TextStyle => {
    const sizeStyles = {
      small: { fontSize: 14, fontWeight: "500" as const },
      medium: { fontSize: 16, fontWeight: "600" as const },
      large: { fontSize: 18, fontWeight: "600" as const },
    };

    return {
      color: getTextColor(),
      ...sizeStyles[size],
    };
  };

  return (
    <Pressable
      className={cn(
        // Base classes
        "flex-row items-center justify-center rounded-xl",

        // Size classes
        size === "small" && "px-4 py-2",
        size === "medium" && "px-5 py-3",
        size === "large" && "px-6 py-4",

        // Variant classes
        variant === "primary" && "bg-primary-500 shadow-soft",
        variant === "secondary" && "bg-neutral-100 border border-neutral-300",
        variant === "outline" && "bg-transparent border-2 border-primary-500",
        variant === "ghost" && "bg-transparent",

        // State classes
        (disabled || isLoading) && "opacity-60",

        className
      )}
      style={[getButtonStyle(), style as ViewStyle]}
      disabled={disabled || isLoading}
      {...props}
    >
      {leftIcon && !isLoading && (
        <Text style={{ marginRight: 8 }}>{leftIcon}</Text>
      )}

      {isLoading ? (
        <Text style={getTextStyle()}>Loading...</Text>
      ) : (
        <Text
          className={cn(
            // Text size classes
            size === "small" && "text-sm font-medium",
            size === "medium" && "text-base font-semibold",
            size === "large" && "text-lg font-semibold",

            // Text color classes
            variant === "primary" && "text-neutral-950",
            variant === "secondary" && "text-neutral-900",
            variant === "outline" && "text-primary-500",
            variant === "ghost" && "text-neutral-900",

            textClassName
          )}
          style={getTextStyle()}
        >
          {title}
        </Text>
      )}

      {rightIcon && !isLoading && (
        <Text style={{ marginLeft: 8 }}>{rightIcon}</Text>
      )}
    </Pressable>
  );
}
