import { RecentActivity, UserProgress } from "@/hooks/useHomeData";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import { FontAwesome6 } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface QuickActionsProps {
  progress: UserProgress;
  activity: RecentActivity;
  className?: string;
}

interface ActionCard {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  route: string;
  gradient: string[];
  shadowColor: string;
  isPrimary?: boolean;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  progress,
  activity,
  className,
}) => {
  const router = useRouter();
  const { t } = useLanguage();

  const handleActionPress = async (route: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(route as any);
  };

  // Generate dynamic action cards based on user state
  const getActionCards = (): ActionCard[] => {
    const cards: ActionCard[] = [];

    // Primary action - Assessment related
    if (!progress.hasStartedAssessment) {
      cards.push({
        id: "start-assessment",
        title: t("home.actions.startAssessment") || "Start Assessment",
        subtitle: `Begin with ${progress.totalQuestions} ${t("home.actions.questions") || "questions"}`,
        icon: "rocket",
        route: "/questionnaire",
        gradient: ["#F59E0B", "#D97706"],
        shadowColor: "#F59E0B",
        isPrimary: true,
      });
    } else if (!progress.hasCompletedAssessment) {
      const remaining = progress.totalQuestions - progress.answeredQuestions;
      cards.push({
        id: "continue-assessment",
        title: t("home.actions.continueAssessment") || "Continue Assessment",
        subtitle: `Just ${remaining} ${t("home.actions.remaining") || "questions left"}`,
        icon: "play",
        route: "/questionnaire",
        gradient: ["#EF4444", "#B91C1C"],
        shadowColor: "#3B82F6",
        isPrimary: true,
      });
    } else {
      cards.push({
        id: "view-results",
        title: t("home.actions.viewResults") || "View Career Matches",
        subtitle: `Discover your ${activity.totalMatches} ${t("home.actions.matches") || "career matches"}`,
        icon: "trophy",
        route: "/results",
        gradient: ["#10B981", "#059669"],
        shadowColor: "#10B981",
        isPrimary: true,
      });
    }

    // Explore careers action
    cards.push({
      id: "explore-careers",
      title: t("home.actions.exploreCareers") || "Explore Careers",
      subtitle: ` ${activity.totalCareersAvailable}+ ${t("home.actions.available") || "careers"}`,
      icon: "compass",
      route: "/(tabs)/explore",
      gradient: ["#6366F1", "#4F46E5"],
      shadowColor: "#6366F1",
    });

    // Results or dashboard action
    // if (progress.hasCompletedAssessment) {
    //   cards.push({
    //     id: "career-dashboard",
    //     title: t("home.actions.dashboard") || "Dashboard",
    //     subtitle: t("home.actions.trackProgress") || "Track your journey",
    //     icon: "chart-line",
    //     route: "/(tabs)/dashboard",
    //     gradient: ["#8B5CF6", "#7C3AED"],
    //     shadowColor: "#8B5CF6",
    //   });
    // } else if (activity.totalMatches > 0) {
    //   cards.push({
    //     id: "partial-results",
    //     title: t("home.actions.preliminaryResults") || "Early Results",
    //     subtitle: `${activity.bestScore}% ${t("home.actions.bestMatch") || "top match"}`,
    //     icon: "chart-simple",
    //     route: "/results",
    //     gradient: ["#EC4899", "#DB2777"],
    //     shadowColor: "#EC4899",
    //   });
    // }

    return cards;
  };

  const actionCards = getActionCards();

  return (
    <View className={cn("px-6 mb-6", className)}>
      {/* Header */}
      <View className="flex-row items-center justify-between mb-5">
        <View className="flex-row items-center">
          <Text className="text-slate-800 font-bold text-xl">
            {t("home.actions.title") || "Quick Actions"}
          </Text>
        </View>
        <View className="bg-slate-100 px-3 py-1 rounded-full">
          <Text className="text-slate-600 text-xs font-medium">
            {actionCards.length} available
          </Text>
        </View>
      </View>

      {/* Primary Action (Full Width) */}
      {actionCards.length > 0 && actionCards[0].isPrimary && (
        <TouchableOpacity
          onPress={() => handleActionPress(actionCards[0].route)}
          activeOpacity={0.9}
          className="mb-4"
        >
          <LinearGradient
            colors={actionCards[0].gradient as [string, string]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              borderRadius: 20,
              padding: 20,
              shadowColor: actionCards[0].shadowColor,
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.25,
              shadowRadius: 16,
            }}
          >
            <View className="flex-row items-center relative z-10">
              <View className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-3xl items-center justify-center mr-5 border border-white/20">
                <FontAwesome6
                  name={actionCards[0].icon as any}
                  size={18}
                  color="white"
                />
              </View>

              <View className="flex-1">
                <Text
                  className="text-white font-bold text-md mb-1"
                  numberOfLines={2}
                  ellipsizeMode="tail"
                  style={{ lineHeight: 22, textAlign: "left" }}
                >
                  {actionCards[0].title}
                </Text>
                <Text
                  className="text-white/90 text-sm leading-5"
                  numberOfLines={2}
                  ellipsizeMode="tail"
                  style={{ lineHeight: 18, textAlign: "left" }}
                >
                  {actionCards[0].subtitle}
                </Text>
              </View>

              <View className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-2xl items-center justify-center border border-white/20">
                <FontAwesome6 name="arrow-right" size={12} color="white" />
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      )}

      {/* Secondary Actions (Enhanced Grid) */}
      {actionCards.length > 1 && (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
          {actionCards.slice(1).map((card, index) => (
            <TouchableOpacity
              key={card.id}
              onPress={() => handleActionPress(card.route)}
              activeOpacity={0.9}
              style={{
                flexBasis: "48%",
                flexGrow: 1,

                maxWidth: "100%",
                marginBottom: 12,
              }}
            >
              <LinearGradient
                colors={card.gradient as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  borderRadius: 20,
                  paddingVertical: 20,
                  paddingHorizontal: 20,
                  shadowColor: card.shadowColor,
                  shadowOffset: { width: 0, height: 8 },
                  shadowOpacity: 0.25,
                  shadowRadius: 16,
                  justifyContent: "center",
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  {/* Icon */}
                  <View
                    style={{
                      width: 38,
                      height: 38,
                      backgroundColor: "rgba(255,255,255,0.10)",
                      borderRadius: 24,
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 10,
                    }}
                  >
                    <FontAwesome6
                      name={card.icon as any}
                      size={20}
                      color="white"
                    />
                  </View>
                  {/* Text */}
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text
                      className="text-white font-bold text-md"
                      style={{ lineHeight: 20, textAlign: "left" }}
                    >
                      {card.title}
                    </Text>
                    {/* <Text
                      className="text-white/90 text-sm"
                      numberOfLines={2}
                      ellipsizeMode="tail"
                      style={{
                        lineHeight: 16,
                        textAlign: "left",
                        marginTop: 2,
                      }}
                    >
                      {card.subtitle}
                    </Text> */}
                  </View>
                  {/* Arrow */}
                   <View className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-2xl items-center justify-center border border-white/20">
                <FontAwesome6 name="arrow-right" size={12} color="white" />
                   </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Progress indicator for non-completed assessments */}
      {/* {!progress.hasCompletedAssessment && progress.hasStartedAssessment && (
        <View className="mt-4 bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-slate-100">
          <View className="flex-row items-center">
            <View className="flex-1 bg-slate-200 rounded-full h-2 mr-4">
              <View
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full"
                style={{ width: `${progress.completionPercentage}%` }}
              />
            </View>
            <Text className="text-slate-600 font-semibold text-sm">
              {progress.completionPercentage}%
            </Text>
          </View>
          <Text className="text-slate-500 text-xs mt-2">
            Assessment progress • {progress.answeredQuestions} of{" "}
            {progress.totalQuestions} complete
          </Text>
        </View>
      )} */}
    </View>
  );
};
