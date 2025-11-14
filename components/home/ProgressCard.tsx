import { Card } from "@/components/ui/Card";
import { UserProgress } from "@/hooks/useHomeData";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import { FontAwesome6 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
interface ProgressCardProps {
  progress: UserProgress;
  className?: string;
}

export const ProgressCard: React.FC<ProgressCardProps> = ({
  progress,
  className,
}) => {
  const { t } = useLanguage();

  // Calculate progress ring parameters
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset =
    circumference - (progress.completionPercentage / 100) * circumference;

  // Enhanced color scheme
  const getProgressColors = () => {
    if (progress.hasCompletedAssessment) {
      return {
        background: ["#ECFDF5", "#D1FAE5"], // emerald
        ring: "#10B981",
        ringBg: "#A7F3D0",
        text: "text-emerald-800",
        subtext: "text-emerald-600",
      };
    } else if (progress.completionPercentage >= 50) {
      return {
        background: ["#EFF6FF", "#DBEAFE"], // blue
        ring: "#3B82F6",
        ringBg: "#93C5FD",
        text: "text-blue-800",
        subtext: "text-blue-600",
      };
    } else {
      return {
        background: ["#FFFBEB", "#FEF3C7"], // amber
        ring: "#F59E0B",
        ringBg: "#FDE68A",
        text: "text-amber-800",
        subtext: "text-amber-600",
      };
    }
  };

  const colors = getProgressColors();

  const getStatusIcon = () => {
    if (progress.hasCompletedAssessment) return "trophy";
    if (progress.completionPercentage >= 75) return "flag-checkered";
    if (progress.completionPercentage >= 50) return "rocket";
    if (progress.hasStartedAssessment) return "play";
    return "compass";
  };

  const getStatusMessage = () => {
    if (progress.hasCompletedAssessment) {
      return t("home.progress.completed") || "Assessment completed! 🎉";
    } else if (progress.completionPercentage >= 75) {
      return "Almost there! Final stretch! 🔥";
    } else if (progress.completionPercentage >= 50) {
      return "Great progress! Keep it up! ⚡";
    } else if (progress.hasStartedAssessment) {
      return (
        t("home.progress.inProgress") || "Keep going, you're doing great! 💪"
      );
    } else {
      return "Ready to discover your path? 🌟";
    }
  };

  return (
    <Card className={cn("mx-6 mb-4", className)} variant="elevated">
      <LinearGradient
        colors={colors.background as [string, string]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10 }}
      >
        <View>
          {/* Header */}
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-1">
              <Text
                className={`${colors.text} font-bold text-lg`}
                numberOfLines={1}
                ellipsizeMode="tail"
                style={{ lineHeight: 22, textAlign: "left" }}
              >
                {t("home.progress.title") || "Assessment Progress"}
              </Text>
              <Text
                className={`${colors.subtext} text-sm`}
                numberOfLines={2}
                ellipsizeMode="tail"
                style={{ lineHeight: 18, textAlign: "left" }}
              >
                {getStatusMessage()}
              </Text>
            </View>
            <View
              className="w-10 h-10 rounded-2xl items-center justify-center shadow-lg"
              style={{ backgroundColor: colors.ring }}
            >
              <FontAwesome6 name={getStatusIcon()} size={16} color="white" />
            </View>
          </View>

          {/* Progress Ring - Centered on top */}
          <View className="items-center mb-6">
            <View className="relative">
              <Svg
                width="80"
                height="80"
                style={{ transform: [{ rotate: "-90deg" }] }}
              >
                {/* Background circle */}
                <Circle
                  cx="40"
                  cy="40"
                  r={radius}
                  stroke={colors.ringBg}
                  strokeWidth="6"
                  fill="none"
                />
                {/* Progress circle */}
                <Circle
                  cx="40"
                  cy="40"
                  r={radius}
                  stroke={colors.ring}
                  strokeWidth="6"
                  fill="none"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              </Svg>

              {/* Percentage Text */}
              <View className="absolute inset-0 items-center justify-center">
                <Text className={`${colors.text} font-bold text-xl`}>
                  {progress.completionPercentage}%
                </Text>
              </View>
            </View>
          </View>

          {/* Metrics Row - Bottom */}
          <View className="flex-row  gap-10">
            {/* Questions Answered */}

            <View
              className="flex-1  rounded-xl px-2 py-1"
              style={{
                backgroundColor: colors.background[0],
              }}
            >
              <View className="flex-row gap-2 items-center justify-center">
                <View
                  className="w-8 h-8 rounded-full items-center justify-center mr-2"
                  style={{ backgroundColor: colors.ring }}
                >
                  <FontAwesome6 name="check" size={12} color="white" />
                </View>
                <View className="flex-1 flex-row gap-2 items-center justify-center">
                  <Text
                    className={`${colors.text} font-bold text-base`}
                    style={{ lineHeight: 18 }}
                  >
                    {progress.answeredQuestions}
                  </Text>
                  <Text
                    className={`${colors.subtext} text-xs`}
                    style={{ lineHeight: 16 }}
                  >
                    {t("home.progress.answered") || "Answered"}
                  </Text>
                </View>
              </View>
            </View>

            {/* Questions Remaining or Completion */}
            <View
              className="flex-1 rounded-xl px-2 py-1"
              style={{
                backgroundColor: colors.background[0],
              }}
            >
              <View className="flex-row gap-2 items-center justify-center">
                <View
                  className="w-8 h-8 rounded-full items-center justify-center mr-2"
                  style={{
                    backgroundColor: progress.hasCompletedAssessment
                      ? "#10B981"
                      : colors.ring,
                  }}
                >
                  <FontAwesome6
                    name={progress.hasCompletedAssessment ? "trophy" : "clock"}
                    size={12}
                    color="white"
                  />
                </View>
                <View className="flex-1 flex-row gap-2 items-center justify-center">
                  <Text
                    className={`${colors.text} font-bold text-base`}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{ lineHeight: 18 }}
                  >
                    {progress.hasCompletedAssessment
                      ? ""
                      : progress.totalQuestions - progress.answeredQuestions}
                  </Text>
                  <Text
                    className={`${colors.subtext} text-xs`}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{ lineHeight: 16 }}
                  >
                    {progress.hasCompletedAssessment
                      ? t("home.progress.completed") || "Complete"
                      : t("home.progress.remaining") || "Remaining"}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Action Hint - Compact */}
          {!progress.hasCompletedAssessment && (
            <View className="mt-4 px-3 py-2">
              <View className="flex-row justify-center items-center">
                <View
                  className="w-6 h-6 rounded-full items-center justify-center mr-2"
                  style={{ backgroundColor: colors.ring }}
                >
                  <FontAwesome6
                    name={
                      progress.hasStartedAssessment ? "arrow-right" : "play"
                    }
                    size={10}
                    color="white"
                  />
                </View>
                <Text
                  className={`${colors.subtext} text-xs flex-1`}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                  style={{ lineHeight: 16 }}
                >
                  {progress.hasStartedAssessment
                    ? t("home.progress.nextStep") ||
                      "Continue where you left off"
                    : t("home.progress.getStarted") ||
                      "Start your assessment to discover careers"}
                </Text>
              </View>
            </View>
          )}

          {/* Completion Celebration - Compact */}
          {progress.hasCompletedAssessment && (
            <View className="mt-4 px-3 py-2">
              <View className="flex-row items-center justify-between bg-white/60 rounded-xl ">
                <View className="flex-row items-center flex-1">
                  <View className="w-6 h-6 bg-emerald-500 rounded-full items-center justify-center mr-2">
                    <FontAwesome6 name="arrow-right" size={10} color="white" />
                  </View>
                  <Text
                    className="text-emerald-800 font-semibold text-sm"
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{ lineHeight: 16 }}
                  >
                    {t("home.progress.viewResults") ||
                      "View your career matches"}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </LinearGradient>
    </Card>
  );
};
