import { Colors, Shadows } from "@/constants/Theme";
import { cn } from "@/lib/utils";
import { TouchableOpacity, type ViewProps } from "react-native";

export type CardProps = ViewProps & {
  variant?: "default" | "elevated" | "outlined" | "glass";
  padding?: "none" | "small" | "medium" | "large";
  className?: string;
  onPress?: () => void;
};

export function Card({
  variant = "default",
  padding = "medium",
  className,
  style,
  children,
  onPress,
  ...props
}: CardProps) {


  const getCardStyle = () => {
    const baseStyle = {
      borderRadius: 16,
    };

    const paddingStyles = {
      none: {},
      small: { padding: 12 },
      medium: { padding: 16 },
      large: { padding: 24 },
    };

    const variantStyles = {
      default: {
        backgroundColor:
       Colors.surface.light,
        ...Shadows.soft,
      },
      elevated: {
        backgroundColor:
           Colors.surface.light,
        ...Shadows.medium,
      },
      outlined: {
        backgroundColor:
           Colors.surface.light,
        borderWidth: 1,
        borderColor:
           Colors.neutral[200],
      },
      glass: {
        backgroundColor:
           `${Colors.surface.light}CC`,
        ...Shadows.soft,
      },
    };

    return {
      ...baseStyle,
      ...paddingStyles[padding],
      ...variantStyles[variant],
    };
  };

  return (
    <TouchableOpacity
      className={cn(
        // Base classes
        "rounded-2xl",

        // Padding classes
        padding === "small" && "p-3",
        padding === "medium" && "p-4",
        padding === "large" && "p-6",

        // Variant classes
        variant === "default" && "bg-surface shadow-soft",
        variant === "elevated" && "bg-surface shadow-medium",
        variant === "outlined" && "bg-surface border border-neutral-200",
        variant === "glass" && "bg-surface/80 shadow-soft",

        className
      )}
      style={[getCardStyle(), style]}
      onPress={onPress}
      {...props}
    >
      {children}
    </TouchableOpacity>
  );
}
