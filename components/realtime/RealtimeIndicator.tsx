import { useRealtimeContext } from "@/lib/realtime/RealtimeProvider";
import { cn } from "@/lib/utils";
import React from "react";
import { Text, View } from "react-native";

interface RealtimeIndicatorProps {
  isConnected: boolean;
  showLabel?: boolean;
  className?: string;
}

export const RealtimeIndicator: React.FC<RealtimeIndicatorProps> = ({
  isConnected,
  showLabel = false,
  className,
}) => {
  return (
    <View className={cn("flex-row items-center gap-2", className)}>
      {/* Connection Status Dot */}
      <View
        className={cn(
          "w-2 h-2 rounded-full",
          isConnected ? "bg-success-500" : "bg-error-500"
        )}
      />

      {/* Optional Label */}
      {showLabel && (
        <Text className="text-sm text-text-muted">
          {isConnected ? "Live" : "Offline"}
        </Text>
      )}
    </View>
  );
};

// Enhanced version with animation that auto-detects connection
export const AnimatedRealtimeIndicator: React.FC<
  Omit<RealtimeIndicatorProps, "isConnected"> & { isConnected?: boolean }
> = ({ isConnected: propIsConnected, showLabel = false, className }) => {
  // Auto-detect connection if not provided
  const realtimeContext = useRealtimeContext();
  const isConnected = propIsConnected ?? realtimeContext.isConnected;

  return (
    <View className={cn("flex-row items-center gap-2", className)}>
      {/* Animated Connection Dot */}
      <View className="relative">
        <View
          className={cn(
            "w-2 h-2 rounded-full",
            isConnected ? "bg-success-500" : "bg-error-500"
          )}
        />
        {isConnected && (
          <View className="absolute inset-0 w-2 h-2 rounded-full bg-success-500 opacity-30 animate-pulse" />
        )}
      </View>

      {/* Status Label */}
      {showLabel && (
        <Text
          className={cn(
            "text-sm font-medium",
            isConnected ? "text-success-600" : "text-error-600"
          )}
        >
          {isConnected ? "🔴 Live" : "⚫ Offline"}
        </Text>
      )}
    </View>
  );
};

// Auto-detecting realtime indicator (no props needed)
export const AutoRealtimeIndicator: React.FC<{
  showLabel?: boolean;
  className?: string;
}> = (props) => {
  return <AnimatedRealtimeIndicator {...props} />;
};
