import { Card } from "@/components/ui/Card";
import { CareerMatch } from "@/hooks/useHomeData";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

interface CareerMatchesProps {
  matches: CareerMatch[];
  className?: string;
}

export const CareerMatches: React.FC<CareerMatchesProps> = ({
  matches,
  className,
}) => {
  const router = useRouter();
  const { t } = useLanguage();

  const handleCareerPress = async (careerId: number) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/career/${careerId}`);
  };

  const handleViewAllPress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push("/results");
  };

  const getScoreColor = (score: number, rank: number) => {
    if (rank === 1) return "text-green-600"; // Top 1: green
    if (rank === 2) return "text-amber-600"; // Top 2: yellow
    if (rank === 3) return "text-orange-600"; // Top 3: orange
    return "text-zinc-600"; // Others: grey
  };

  const getScoreBadgeColor = (score: number, rank: number) => {
    if (rank === 1) return "bg-green-100 border-green-200";
    if (rank === 2) return "bg-amber-100 border-amber-200";
    if (rank === 3) return "bg-orange-100 border-orange-200";
    return "bg-zinc-100 border-zinc-200";
  };

  const getTeerLabel = (teer: number) => {
    return `TEER ${teer}`;
  };

  const getRankEmoji = (rank: number) => {
    switch (rank) {
      case 1:
        return "🥇";
      case 2:
        return "🥈";
      case 3:
        return "🥉";
      default:
        return "🎯";
    }
  };

  if (matches.length === 0) {
    return (
      <View className={cn("px-6 mb-6", className)}>
        <View className="bg-neutral-50 rounded-2xl p-6 items-center">
          <Text className="text-4xl mb-3">🔍</Text>
          <Text className="text-neutral-800 font-bold text-center mb-2">
            {t("home.matches.noMatches") || "No Matches Yet"}
          </Text>
          <Text className="text-neutral-600 text-center text-sm">
            {t("home.matches.completeAssessment") ||
              "Complete your assessment to discover career matches!"}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className={cn("mb-6", className)}>
      {/* Section Header */}
      <View className="px-6 mb-4 flex-row justify-between items-center">
        <View>
          <Text className="text-text-light font-bold text-xl">
            {t("home.matches.title") || "Your Top Matches"}
          </Text>
          <Text className="text-text-muted text-sm">
            {t("home.matches.subtitle") || "Careers that match your interests"}
          </Text>
        </View>

        {matches.length > 0 && (
          <TouchableOpacity
            onPress={handleViewAllPress}
            className="px-3 py-2  rounded-lg"
            activeOpacity={0.7}
          >
            <Text className="text-blue-600 underline font-semibold text-sm mb-2">
              {t("home.matches.viewAll") || "View All"}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Career Cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 16 }}
      >
        {matches.map((match) => (
          <TouchableOpacity
            key={match.id}
            onPress={() => handleCareerPress(match.id)}
            activeOpacity={0.8}
            style={{ marginRight: 0 }}
          >
            <Card
              className="w-72 p-5 mb-2 mt-2"
              variant="elevated"
              style={{
                minHeight: 240,
                flexGrow: 1,
                flexShrink: 1,
                marginRight: 0,
                justifyContent: "flex-start",
                alignItems: "stretch",
              }}
            >
              {/* Top Row: Rank left, Score right */}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 8,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Text style={{ fontSize: 18, marginRight: 4 }}>
                    {getRankEmoji(match.rank)}
                  </Text>
                  <Text
                    className="text-text-muted text-xs font-medium"
                    style={{ fontSize: 12 }}
                  >
                    {t("home.matches.rank") || "Rank"} #{match.rank}
                  </Text>
                </View>
                <View
                  className={cn(
                    "px-3 py-1 rounded-full border",
                    getScoreBadgeColor(match.score, match.rank)
                  )}
                  style={{ minWidth: 48, alignItems: "center" }}
                >
                  <Text
                    className={cn(
                      "font-bold text-sm",
                      getScoreColor(match.score, match.rank)
                    )}
                    style={{ fontSize: 14 }}
                  >
                    {match.score}%
                  </Text>
                </View>
              </View>

              {/* Career Title */}
              <Text
                className="text-text-light font-bold text-lg mb-2 leading-tight"
                numberOfLines={1}
                ellipsizeMode="tail"
                style={{ lineHeight: 22, textAlign: "left" }}
              >
                {match.title}
              </Text>

              {/* Description */}
              <Text
                className="text-text-muted text-sm leading-relaxed mb-4"
                numberOfLines={2}
                ellipsizeMode="tail"
                style={{ lineHeight: 18, textAlign: "left", minHeight: 36 }}
              >
                {match.description}
              </Text>

              {/* Footer with TEER and outlook */}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: 12,
                  borderTopWidth: 1,
                  borderTopColor: "#F3F4F6",
                }}
              >
                <View
                  style={{
                    backgroundColor: "#F3F4F6",
                    paddingHorizontal: 12,
                    paddingVertical: 4,
                    borderRadius: 12,
                  }}
                >
                  <Text
                    style={{
                      color: "#374151",
                      fontWeight: "500",
                      fontSize: 12,
                    }}
                  >
                    {getTeerLabel(match.teer)}
                  </Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      backgroundColor: "#22C55E",
                      borderRadius: 4,
                      marginRight: 6,
                    }}
                  />
                  <Text
                    style={{
                      color: "#16A34A",
                      fontSize: 12,
                      fontWeight: "500",
                      textTransform: "capitalize",
                    }}
                  >
                    {match.jobOutlook}
                  </Text>
                </View>
              </View>

              {/* Learn More indicator */}
              <View
                style={{
                  marginTop: 12,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "flex-end",
                }}
              >
                <Text
                  className="underline"
                  style={{
                    color: "#F59E0B",
                    fontWeight: "600",
                    fontSize: 14,
                    marginRight: 4,
                  }}
                >
                  {t("home.matches.learnMore") || "Learn More"}
                </Text>
                <Text style={{ color: "#F59E0B", fontSize: 16 }}>→</Text>
              </View>
            </Card>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* View All Button (if needed) */}
      {/* {matches.length >= 3 && (
        <View className="px-6 mt-4">
          <TouchableOpacity
            onPress={handleViewAllPress}
            className="bg-primary-50 border border-primary-200 rounded-2xl p-4 items-center"
            activeOpacity={0.7}
          >
            <Text className="text-primary-700 font-semibold">
              {t("home.matches.seeAllMatches") || "See All Career Matches"}
            </Text>
          </TouchableOpacity>
        </View>
      )} */}
    </View>
  );
};
