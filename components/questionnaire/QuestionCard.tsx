import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import { QuestionCategory, QuestionWithAnswer } from "@/types/questionnaire";
import * as Haptics from "expo-haptics";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface QuestionCardProps {
  question: QuestionWithAnswer;
  onAnswer: (answer: boolean) => void;
  isAnimating?: boolean;
  className?: string;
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

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  onAnswer,
  isAnimating = false,
  className,
}) => {
  const { t, language } = useLanguage();

  // Safety check for question data
  if (!question || !question.id) {
    return null;
  }

  const questionText =
    language === "FR"
      ? question.question_text_fr || question.question_text_en || ""
      : question.question_text_en || question.question_text_fr || "";
  const categoryColor = getCategoryColor(question.category);
  const categoryIcon = getCategoryIcon(question.category);

  const handleAnswer = async (answer: boolean) => {
    // 🚀 INSTANT HAPTIC FEEDBACK - No await for immediate response
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    // 🎯 IMMEDIATE CALLBACK - Don't wait for haptics
    onAnswer(answer);
  };

  const getAnswerButtonStyle = (isYes: boolean) => {
    const baseClasses =
      "flex-1 py-6 px-8 rounded-2xl items-center justify-center border-2";

    if (question.hasBeenAnswered && question.userAnswer === isYes) {
      return isYes
        ? `${baseClasses} bg-green-500 border-green-500`
        : `${baseClasses} bg-red-500 border-red-500`;
    }

    return isYes
      ? `${baseClasses} bg-green-50 border-green-200 hover:bg-green-100`
      : `${baseClasses} bg-red-50 border-red-200 hover:bg-red-100`;
  };

  const getAnswerTextStyle = (isYes: boolean) => {
    if (question.hasBeenAnswered && question.userAnswer === isYes) {
      return "text-white font-bold text-lg";
    }

    return isYes
      ? "text-green-700 font-bold text-lg"
      : "text-red-700 font-bold text-lg";
  };

  return (
    <Card className={cn("mx-6 mb-6", className)} variant="elevated">
      <View className="p-6">
        {/* Category Header */}
        <View className="flex-row items-center mb-6">
          <View
            className="w-12 h-12 rounded-xl items-center justify-center mr-3"
            style={{ backgroundColor: `${categoryColor}20` }}
          >
            <Text className="text-2xl">{categoryIcon}</Text>
          </View>
          <View className="flex-1">
            <Text
              className="font-semibold text-sm"
              style={{ color: categoryColor }}
            >
              {t(`questionnaire.categories.${question.category}`) ||
                question.category.toUpperCase()}
            </Text>
            <Text className="text-text-muted text-xs">
              {t("questionnaire.instructions") ||
                "Select Yes or No based on your interests"}
            </Text>
          </View>
        </View>

        {/* Question Text */}
        <View className="mb-8">
          <Text className="text-text-light text-xl leading-relaxed font-semibold text-center">
            {questionText}
          </Text>
        </View>

        {/* Answer Buttons */}
        <View className="flex-row space-x-4">
          {/* No Button */}
          <TouchableOpacity
            onPress={() => handleAnswer(false)}
            activeOpacity={0.8}
            disabled={isAnimating}
            className={getAnswerButtonStyle(false)}
          >
            <View className="items-center">
              <Text className="text-3xl mb-2">❌</Text>
              <Text className={getAnswerTextStyle(false)}>
                {t("common.no") || "No"}
              </Text>
            </View>
          </TouchableOpacity>

          {/* Yes Button */}
          <TouchableOpacity
            onPress={() => handleAnswer(true)}
            activeOpacity={0.8}
            disabled={isAnimating}
            className={getAnswerButtonStyle(true)}
          >
            <View className="items-center">
              <Text className="text-3xl mb-2">✅</Text>
              <Text className={getAnswerTextStyle(true)}>
                {t("common.yes") || "Yes"}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Answer Status */}
        {question.hasBeenAnswered && (
          <View className="mt-6 pt-4 border-t border-neutral-100">
            <View className="flex-row items-center justify-center">
              <View className="w-2 h-2 bg-green-500 rounded-full mr-3" />
              <Text className="text-text-muted text-sm">
                {t("questionnaire.answered") || "Question answered"}
              </Text>
            </View>
          </View>
        )}
      </View>
    </Card>
  );
};
