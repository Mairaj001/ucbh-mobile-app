import { CareerMatches } from "@/components/home/CareerMatches";
import { HomeHeader } from "@/components/home/HomeHeader";
import { ProgressCard } from "@/components/home/ProgressCard";
import { QuickActions } from "@/components/home/QuickActions";
import { RecentActivity } from "@/components/home/RecentActivity";
import { ScrollableScreen } from "@/components/layout/ScreenWrapper";
import { LanguageNavigationHandler } from "@/components/navigation/LanguageNavigationHandler";

import { useHomeData } from "@/hooks/useHomeData";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useRouter } from "expo-router";
import React from "react";
import { RefreshControl, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { progress, topMatches, activity, loading, error, refresh } =
    useHomeData();

  // console.log(progress,"progress//////////");
  const handleProfilePress = () => {
    router.push("/(tabs)/profile" as any);
  };

  const handleRefresh = () => {
    refresh();
  };

  // Error state
  if (error && !progress) {
    return (
      <LanguageNavigationHandler>
        <ScrollableScreen backgroundColor="#b31c1f">
          <View className="flex-1 justify-center items-center px-6">
            <Text className="text-4xl mb-4">😔</Text>
            <Text className="text-center text-text-light font-bold mb-2">
              {t("errors.generic") || "Something went wrong"}
            </Text>
            <Text className="text-center text-text-muted mb-6">{error}</Text>
            <Text
              className="text-primary-600 font-semibold"
              onPress={handleRefresh}
            >
              {t("common.retry") || "Try Again"}
            </Text>
          </View>
        </ScrollableScreen>
      </LanguageNavigationHandler>
    );
  }

  return (
    <LanguageNavigationHandler>
      <ScrollableScreen
        style={{ flex: 1 }}
        backgroundColor="#F6F6F6"
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refresh}
            tintColor="#22223B"
            colors={["#22223B"]}
          />
        }
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* Header Section */}
        <HomeHeader onProfilePress={handleProfilePress} />

        {/* Progress Card */}
        {progress && <ProgressCard progress={progress} />}

        {/* Quick Actions */}
        {progress && activity && (
          <QuickActions progress={progress} activity={activity} />
        )}

        {/* Career Matches */}
        <CareerMatches matches={topMatches} />

        {/* Recent Activity */}
        {activity && <RecentActivity activity={activity} />}

        {/* Loading State Overlay */}
        {loading && !progress && (
          <View className="absolute inset-0 bg-white/80 justify-center items-center">
            <Text className="text-text-muted">
              {t("common.loading") || "Loading..."}
            </Text>
          </View>
        )}
      </ScrollableScreen>
    </LanguageNavigationHandler>
  );
}
