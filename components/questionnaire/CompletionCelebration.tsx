import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { Animated, Text, View } from "react-native";

interface CompletionCelebrationProps {
  totalQuestions: number;
  timeSpent: number; // in minutes
  onViewResults: () => void;
  onReturnHome: () => void;
  className?: string;
}

export const CompletionCelebration: React.FC<CompletionCelebrationProps> = ({
  totalQuestions,
  timeSpent,
  onViewResults,
  onReturnHome,
  className,
}) => {
  const { t } = useLanguage();
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  useEffect(() => {
    // Celebration haptic feedback
    const celebrate = async () => {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setTimeout(
        () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
        500
      );
    };

    celebrate();

    // Entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const formatTime = (minutes: number): string => {
    if (minutes < 1)
      return t("questionnaire.lessThanMinute") || "Less than a minute";
    if (minutes === 1) return t("questionnaire.oneMinute") || "1 minute";
    return (
      t("questionnaire.minutes", { count: Math.round(minutes) }) ||
      `${Math.round(minutes)} minutes`
    );
  };

  return (
    <Animated.View
      className={cn("flex-1 px-6 py-8", className)}
      style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }],
      }}
    >
      {/* Celebration Header */}
      <View className="items-center mb-8">
        <LinearGradient
          colors={["#FFFBEB", "#FEF3C7", "#FBBF24"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          <Text className="text-6xl">🎉</Text>
        </LinearGradient>

        <Text className="text-text-light text-3xl font-bold text-center mb-3">
          {t("questionnaire.congratulations") || "Congratulations!"}
        </Text>

        <Text className="text-text-muted text-center text-lg leading-relaxed px-4">
          {t("questionnaire.completedMessage") ||
            "You've successfully completed the career assessment!"}
        </Text>
      </View>

      {/* Stats Cards */}
      <View className="space-y-4 mb-8">
        {/* Questions Answered */}
        <View className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
          <View className="flex-row items-center">
            <View className="w-14 h-14 bg-green-100 rounded-xl items-center justify-center mr-4">
              <Text className="text-2xl">✅</Text>
            </View>
            <View className="flex-1">
              <Text className="text-text-light font-bold text-xl">
                {totalQuestions}
              </Text>
              <Text className="text-text-muted">
                {t("questionnaire.questionsAnswered") || "Questions answered"}
              </Text>
            </View>
          </View>
        </View>

        {/* Time Spent */}
        <View className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
          <View className="flex-row items-center">
            <View className="w-14 h-14 bg-blue-100 rounded-xl items-center justify-center mr-4">
              <Text className="text-2xl">⏱️</Text>
            </View>
            <View className="flex-1">
              <Text className="text-text-light font-bold text-xl">
                {formatTime(timeSpent)}
              </Text>
              <Text className="text-text-muted">
                {t("questionnaire.timeSpent") || "Time spent"}
              </Text>
            </View>
          </View>
        </View>

        {/* Ready for Matching */}
        <View className="bg-gradient-to-r from-primary-50 to-amber-50 rounded-2xl p-6 border border-primary-200">
          <View className="flex-row items-center">
            <View className="w-14 h-14 bg-primary-100 rounded-xl items-center justify-center mr-4">
              <Text className="text-2xl">🎯</Text>
            </View>
            <View className="flex-1">
              <Text className="text-primary-800 font-bold text-lg">
                {t("questionnaire.readyForMatching") ||
                  "Ready for career matching!"}
              </Text>
              <Text className="text-primary-600 text-sm">
                {t("questionnaire.matchingMessage") ||
                  "Your responses will help us find the perfect career matches"}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View className="space-y-4 mt-auto">
        <Button
          title={t("questionnaire.viewMyResults") || "View My Career Matches"}
          onPress={onViewResults}
          variant="primary"
          size="large"
          className="w-full py-5 rounded-2xl"
          leftIcon={<Text className="text-white text-xl">🚀</Text>}
        />

        <Button
          title={t("questionnaire.returnHome") || "Return to Home"}
          onPress={onReturnHome}
          variant="outline"
          size="large"
          className="w-full py-5 rounded-2xl"
        />
      </View>

      {/* Footer Message */}
      <View className="mt-6 items-center">
        <Text className="text-text-muted text-sm text-center px-4">
          {t("questionnaire.completionFooter") ||
            "Your responses have been saved and you can view your results anytime"}
        </Text>
      </View>
    </Animated.View>
  );
};
