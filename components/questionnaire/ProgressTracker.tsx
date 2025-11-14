import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import { QuestionCategory, QuestionnaireProgress } from "@/types/questionnaire";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, View } from "react-native";

interface ProgressTrackerProps {
  progress: QuestionnaireProgress;
  className?: string;
  showDetailedStats?: boolean;
}

const getCategoryColor = (category: QuestionCategory): string => {
  const colors = {
    social: "#3B82F6",
    technical: "#8B5CF6",
    creative: "#EC4899",
    organizational: "#10B981",
    outdoor: "#059669",
    health: "#EF4444",
    admin: "#F59E0B",
    it_network: "#6366F1",
    cybersecurity: "#DC2626",
    trades: "#92400E",
  };
  return colors[category] || "#6B7280";
};

const getCategoryIcon = (category: QuestionCategory): string => {
  const icons = {
    social: "👥",
    technical: "🔧",
    creative: "🎨",
    organizational: "📊",
    outdoor: "🌲",
    health: "🏥",
    admin: "📝",
    it_network: "💻",
    cybersecurity: "🔒",
    trades: "🔨",
  };
  return icons[category] || "❓";
};

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  progress,
  className,
  showDetailedStats = false,
}) => {
  const { t } = useLanguage();

  // Safety checks for progress object
  if (!progress || typeof progress.percentage !== "number") {
    return null;
  }

  const categoryColor = getCategoryColor(progress.currentCategory);
  const categoryIcon = getCategoryIcon(progress.currentCategory);

  return (
    <View className={cn("px-6 py-4", className)}>
      {/* Main Progress Bar */}
      <View className="mb-4">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="text-text-light font-semibold">
            {t("questionnaire.questionProgress", {
              current: progress.currentQuestion,
              total: progress.totalQuestions,
            }) ||
              `Question ${progress.currentQuestion} of ${progress.totalQuestions}`}
          </Text>
          <Text className="text-primary-600 font-bold">
            {Math.round(progress.percentage || 0)}%
          </Text>
        </View>

        {/* Progress Bar */}
        <View className="bg-neutral-200 h-3 rounded-full overflow-hidden">
          <LinearGradient
            colors={["#FFCB74", "#F59E0B"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              width: `${Math.round(progress.percentage || 0)}%`,
              height: "100%",
            }}
          />
        </View>
      </View>

      {showDetailedStats && (
        <>
          {/* Current Category Progress */}
          <View className="bg-neutral-50 rounded-xl p-4 mb-4">
            <View className="flex-row items-center mb-3">
              <View
                className="w-10 h-10 rounded-lg items-center justify-center mr-3"
                style={{ backgroundColor: `${categoryColor}20` }}
              >
                <Text className="text-xl">{categoryIcon}</Text>
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-text-light">
                  {t(`questionnaire.categories.${progress.currentCategory}`) ||
                    progress.currentCategory}
                </Text>
                <Text className="text-text-muted text-sm">
                  {t("questionnaire.currentCategory") || "Current category"}
                </Text>
              </View>
              <Text
                className="font-bold text-sm"
                style={{ color: categoryColor }}
              >
                {progress.categoryProgress}%
              </Text>
            </View>

            {/* Category Progress Bar */}
            <View className="bg-neutral-200 h-2 rounded-full overflow-hidden">
              <View
                className="h-full rounded-full"
                style={{
                  backgroundColor: categoryColor,
                  width: `${progress.categoryProgress}%`,
                }}
              />
            </View>
          </View>

          {/* Time Estimate */}
          <View className="flex-row items-center justify-between bg-primary-50 rounded-xl p-4">
            <View className="flex-row items-center">
              <Text className="text-xl mr-3">⏱️</Text>
              <View>
                <Text className="text-primary-800 font-semibold">
                  {t("questionnaire.timeRemaining") ||
                    "Estimated time remaining"}
                </Text>
                <Text className="text-primary-600 text-sm">
                  {progress.estimatedTimeRemaining === 1
                    ? t("questionnaire.oneMinute") || "1 minute"
                    : t("questionnaire.minutes", {
                        count: progress.estimatedTimeRemaining,
                      }) || `${progress.estimatedTimeRemaining} minutes`}
                </Text>
              </View>
            </View>

            <View className="items-end">
              <Text className="text-primary-800 font-bold text-lg">
                {progress.totalQuestions - progress.currentQuestion + 1}
              </Text>
              <Text className="text-primary-600 text-xs">
                {t("questionnaire.questionsLeft") || "questions left"}
              </Text>
            </View>
          </View>
        </>
      )}
    </View>
  );
};
