import { Card } from "@/components/ui/Card";
import { RecentActivity as ActivityData } from "@/hooks/useHomeData";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Text, View } from "react-native";
interface RecentActivityProps {
  activity: ActivityData;
  className?: string;
}
interface ActivityItem {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle?: string;
}

export const RecentActivity: React.FC<RecentActivityProps> = ({
  activity,
  className,
}) => {
  const { t } = useLanguage();

  const formatTimeAgo = (date: Date | null): string => {
    if (!date) return t("home.activity.never") || "Never";

    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    );
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInHours < 1) {
      return t("home.activity.justNow") || "Just now";
    } else if (diffInHours < 24) {
      return diffInHours === 1
        ? t("home.activity.oneHourAgo") || "1 hour ago"
        : `${diffInHours} ${t("home.activity.hoursAgo") || "hours ago"}`;
    } else if (diffInDays === 1) {
      return t("home.activity.yesterday") || "Yesterday";
    } else if (diffInDays < 7) {
      return `${diffInDays} ${t("home.activity.daysAgo") || "days ago"}`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const getActivityItems = (): ActivityItem[] => {
    const items: ActivityItem[] = [];

    // Last activity
    items.push({
      icon: (
        <Ionicons name="calendar-number-outline" size={20} color="#22223B" />
      ),
      title: t("home.activity.lastActivity") || "Last Activity",
      value: formatTimeAgo(activity.lastAnswered),
      subtitle: activity.lastAnswered
        ? t("home.activity.questionAnswered") || "Question answered"
        : t("home.activity.getStarted") ||
          "Get started with your first question",
    });

    // Career matches found
    if (activity.totalMatches > 0) {
      items.push({
        icon: <Feather name="target" size={20} color="#22223B" />,
        title: t("home.activity.careerMatches") || "Career Matches",
        value: activity.totalMatches.toString(),
        subtitle: t("home.activity.matchesFound") || "matches found",
      });
    }

    // Best score achieved
    if (activity.bestScore > 0) {
      items.push({
        icon: <Feather name="award" size={20} color="#22223B" />,
        title: t("home.activity.bestScore") || "Best Match Score",
        value: `${activity.bestScore}%`,
        subtitle: t("home.activity.compatibility") || "compatibility",
      });
    }

    // Total careers available
    items.push({
      icon: <Ionicons name="book-outline" size={20} color="#22223B" />,
      title: t("home.activity.careersAvailable") || "Careers Available",
      value: activity.totalCareersAvailable.toString(),
      subtitle: t("home.activity.toExplore") || "careers to explore",
    });

    return items;
  };

  const activityItems = getActivityItems();

  return (
    <View className={cn("px-6 mb-6", className)}>
      <Text className="text-text-light font-bold text-xl mb-4">
        {t("home.activity.title") || "Your Journey"}
      </Text>

      <Card
        className="p-5 bg-neutral-50 rounded-2xl shadow-sm"
        variant="default"
        style={{ borderRadius: 20 }}
      >
        <View>
          {activityItems.map((item, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 12,
                borderBottomWidth: index !== activityItems.length - 1 ? 1 : 0,
                borderBottomColor: "#F3F4F6",
              }}
            >
              {/* Icon Container */}
              <View
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: "#f1f5f9",
                  borderRadius: 12,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 16,
                }}
              >
                {item.icon}
              </View>
              {/* Content */}
              <View style={{ flex: 1, minWidth: 0 }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                  }}
                >
                  <Text
                    style={{
                      color: "#1F2937",
                      fontWeight: "600",
                      fontSize: 16,
                    }}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {item.title}
                  </Text>
                  <Text
                    style={{
                      color: "#64748B",
                      fontWeight: "bold",
                      fontSize: 14,
                    }}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {item.value}
                  </Text>
                </View>
                {item.subtitle && (
                  <Text
                    style={{ color: "#6B7280", fontSize: 13, marginTop: 2 }}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {item.subtitle}
                  </Text>
                )}
              </View>
            </View>
          ))}
        </View>
        {/* Motivational Footer */}
        <View
          style={{
            marginTop: 24,
            paddingTop: 16,
            borderTopWidth: 2,
            borderTopColor: "#F3F4F6",
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: "#F3F4F6",
              borderRadius: 16,
              padding: 16,
              width: "100%",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 22, marginRight: 10 }}>💫</Text>
            <Text
              style={{
                color: "#64748B",
                fontWeight: "600",
                fontSize: 14,
                flex: 1,
              }}
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {activity.totalMatches === 0
                ? t("home.activity.motivationStart") ||
                  "Start your journey to discover amazing career opportunities!"
                : activity.bestScore >= 80
                  ? t("home.activity.motivationExcellent") ||
                    "Excellent progress! You're finding great career matches."
                  : t("home.activity.motivationKeepGoing") ||
                    "Keep going! The more questions you answer, the better your matches."}
            </Text>
          </View>
        </View>
      </Card>
    </View>
  );
};
