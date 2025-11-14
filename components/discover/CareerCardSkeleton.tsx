import { Colors } from "@/constants/Theme";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

export function CareerCardSkeleton() {
  const backgroundColor = "#d8d9da";

  const skeletonBase = Colors.neutral[300] + "55";

  // shimmer animation value
  const progress = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withRepeat(withTiming(1, { duration: 1200 }), -1, true);
  }, []);

  // animated shimmer style
  const shimmerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: progress.value * 200 }],
    };
  });

  // Skeleton Item Component
  const SkeletonItem = ({ w = 100, h = 14 }: { w: number; h: number }) => (
    <View
      style={[
        styles.skeleton,
        {
          width: w,
          height: h,

          backgroundColor: skeletonBase,
          overflow: "hidden",
        },
      ]}
    >
      <Animated.View style={[StyleSheet.absoluteFill, shimmerStyle]}>
        <LinearGradient
          colors={["transparent", "rgba(255,255,255,0.5)", "transparent"]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={{ flex: 1 }}
        />
      </Animated.View>
    </View>
  );

  return (
    <View
      className="rounded-2xl p-4 mx-3 my-2 shadow-sm"
      style={{ backgroundColor }}
    >
      {/* Header */}
      <View className="flex-row justify-between items-start mb-4">
        <View className="flex-1 mr-3 space-y-2">
          <SkeletonItem h={16} w={100} />
          <SkeletonItem h={16} w={75} />
        </View>

        <View className="flex-row gap-2">
          <SkeletonItem h={24} w={56} />
          <SkeletonItem h={24} w={56} />
        </View>
      </View>

      {/* Description */}
      <View className="mb-4 space-y-2">
        <SkeletonItem h={12} w={100} />
        <SkeletonItem h={12} w={90} />
        <SkeletonItem h={12} w={65} />
      </View>

      {/* Footer */}
      <View className="flex-row justify-between items-center">
        <View className="flex-row gap-4 flex-1">
          <View className="flex-row items-center gap-2">
            <SkeletonItem h={24} w={24} />
            <SkeletonItem h={12} w={80} />
          </View>
          <View className="flex-row items-center gap-2">
            <SkeletonItem h={24} w={24} />
            <SkeletonItem h={12} w={80} />
          </View>
        </View>
        <SkeletonItem h={32} w={32} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    position: "relative",
    overflow: "hidden",
  },
});
