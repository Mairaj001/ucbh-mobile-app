// Career Results Screen

import { useLocalSearchParams, useRouter } from "expo-router";

import React, { useEffect, useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";

import { BottomSafeScreen } from "@/components/layout/ScreenWrapper";
import { LanguageNavigationHandler } from "@/components/navigation/LanguageNavigationHandler";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

import { useCareerResults } from "@/hooks/useCareerResults";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getInterestedCareerIds } from "@/services/supabase";
import { useQuestionnaireStore } from "@/stores/questionnaireStore";
import type { CareerRecommendation } from "@/types/career-results";
import { TEER_LEVELS } from "@/types/career-results";

export default function ResultsScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { language } = useLanguage();
  const params = useLocalSearchParams();
  const { interestedCareerIds } = useQuestionnaireStore();
  const [dbInterestedIds, setDbInterestedIds] = useState<number[] | null>(null);

  const {
    results,
    recommendations,
    topRecommendations,
    loading,
    calculating,
    error,
    hasResults,
    calculateResults,
  } = useCareerResults();

  const [showAllResults, setShowAllResults] = useState(false);

  // Auto-calculate results if triggered from questionnaire completion
  useEffect(() => {
    if (params.calculate === "true") {
      calculateResults(true);
    }
  }, [params.calculate, calculateResults]);

  // Load interested careers from DB when filtering by interested
  useEffect(() => {
    const load = async () => {
      if ((params.filter as string) === "interested") {
        const { ids } = await getInterestedCareerIds();
        setDbInterestedIds(ids || []);
      }
    };
    load();
  }, [params.filter]);

  const handleCareerPress = (career: CareerRecommendation) => {
    router.push(`/career/${career.id}`);
  };

  const handleRetakeQuiz = () => {
    router.push("/(tabs)/questionnaire");
  };

  const handleViewAllCareers = () => {
    setShowAllResults(true);
  };

  const renderCareerCard = ({
    item: career,
  }: {
    item: CareerRecommendation;
  }) => {
    const title = language === "FR" ? career.title_fr : career.title_en;
    const description =
      language === "FR" ? career.description_fr : career.description_en;
    const teerInfo = TEER_LEVELS[career.teer];
    const teerTitle =
      language === "FR" ? teerInfo?.title_fr : teerInfo?.title_en;

    return (
      <Card
        className="mb-4 mx-4 p-0 overflow-hidden rounded-2xl border border-neutral-200 bg-white"
        onPress={() => handleCareerPress(career)}
      >
        <View className="p-5">
          {/* Title and match */}
          <View className="flex-row items-start justify-between mb-3">
            <Text
              className="font-semibold text-base text-neutral-900 flex-1 pr-3"
              numberOfLines={2}
            >
              {title}
            </Text>
            <View className="items-end">
              <Text className="text-neutral-500 text-[10px]">Match</Text>
              <Text className="font-bold text-neutral-900">
                {career.match_percentage}%
              </Text>
            </View>
          </View>

          {/* Match progress */}
          <View className="mb-3">
            <View className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
              <View
                className="h-full bg-neutral-900"
                style={{
                  width: `${Math.min(100, Math.max(0, career.match_percentage))}%`,
                }}
              />
            </View>
          </View>

          {/* Meta */}
          <View className="flex-row items-center mb-3">
            <View className="bg-neutral-100 px-2.5 py-1 rounded-full mr-2">
              <Text className="text-neutral-700 font-medium text-[11px]">
                TEER {career.teer}
              </Text>
            </View>
            <Text className="text-neutral-500 text-[11px]" numberOfLines={1}>
              {teerTitle}
            </Text>
          </View>

          {/* Description */}
          <Text
            className="text-neutral-600 leading-relaxed text-[13px]"
            numberOfLines={3}
          >
            {description}
          </Text>
        </View>
      </Card>
    );
  };

  // Loading state
  if (loading || calculating) {
    return (
      <LanguageNavigationHandler>
        <BottomSafeScreen backgroundColor="#F6F6F6" padding="medium">
          <View className="flex-1 justify-center items-center">
            <Text className="text-4xl mb-4">🎯</Text>
            <Text className="text-center font-bold mb-2">
              {calculating
                ? t("results.calculating") || "Calculating Your Results..."
                : t("results.loading") || "Loading Results..."}
            </Text>
            <Text className="text-center text-text-muted">
              {t("results.calculating_description") ||
                "Analyzing your responsses to find the best career matches"}
            </Text>
          </View>
        </BottomSafeScreen>
      </LanguageNavigationHandler>
    );
  }

  // Error state
  if (error) {
    return (
      <LanguageNavigationHandler>
        <BottomSafeScreen backgroundColor="#F6F6F6" padding="medium">
          <View className="flex-1 justify-center items-center">
            <Text className="text-4xl mb-4">😔</Text>
            <Text className="text-center font-bold mb-2">
              {t("results.error.title") || "Something went wrong"}
            </Text>
            <Text className="text-center text-text-muted mb-6">{error}</Text>
            <Button
              title={t("common.retry") || "Try Again"}
              onPress={() => calculateResults(true)}
              className="mb-4"
            />
            <Button
              title={t("common.back") || "Go Back"}
              variant="secondary"
              onPress={() => router.back()}
            />
          </View>
        </BottomSafeScreen>
      </LanguageNavigationHandler>
    );
  }

  // No results state
  if (!hasResults) {
    return (
      <LanguageNavigationHandler>
        <BottomSafeScreen backgroundColor="#F6F6F6" padding="medium">
          <View className="flex-1 justify-center items-center">
            <Text className="text-4xl mb-4">📝</Text>
            <Text className="text-center font-bold mb-2">
              {t("results.empty.title") || "Complete the Questionnaire"}
            </Text>
            <Text className="text-center text-text-muted mb-6">
              {t("results.empty.description") ||
                "Answer more questions to get personalized career recommendations"}
            </Text>
            <Button
              title={t("results.empty.action") || "Start Questionnaire"}
              onPress={handleRetakeQuiz}
            />
          </View>
        </BottomSafeScreen>
      </LanguageNavigationHandler>
    );
  }

  const isInterestedFilter = (params.filter as string) === "interested";
  const baseList = showAllResults ? recommendations : topRecommendations;
  const interestedFiltered = isInterestedFilter
    ? baseList.filter((c) =>
        (dbInterestedIds ?? interestedCareerIds).includes(c.id)
      )
    : baseList;
  const displayedRecommendations = interestedFiltered;

  // If filtering by interested and no items left, offer to view all
  if (isInterestedFilter && interestedFiltered.length === 0) {
    return (
      <LanguageNavigationHandler>
        <BottomSafeScreen backgroundColor="#F6F6F6" padding="medium">
          <View className="flex-1 justify-center items-center">
            <Text className="text-4xl mb-4">🤔</Text>
            <Text className="text-center font-bold mb-2">
              {t("results.interested.empty.title") ||
                "No interested careers selected"}
            </Text>
            <Text className="text-center text-text-muted mb-6">
              {t("results.interested.empty.description") ||
                "You didn’t mark any careers as interested. You can still view all your matches."}
            </Text>
            <Button
              title={
                t("results.view_all", { count: recommendations.length }) ||
                `View All ${recommendations.length} Matches`
              }
              onPress={() => router.replace("/results")}
            />
          </View>
        </BottomSafeScreen>
      </LanguageNavigationHandler>
    );
  }

  return (
    <LanguageNavigationHandler>
      <BottomSafeScreen style={{ flex: 1 }} backgroundColor="#F6F6F6">
        <FlatList
          data={displayedRecommendations}
          renderItem={renderCareerCard}
          keyExtractor={(item) => item.id.toString()}
          refreshControl={
            <RefreshControl
              refreshing={calculating}
              onRefresh={() => calculateResults(true)}
              tintColor="#0ea5e9"
              colors={["#0ea5e9"]}
            />
          }
          ListHeaderComponent={() => (
            <View className="px-4 pt-6 pb-4 border-b border-neutral-200 bg-white">
              <Text className="text-neutral-900 text-xl font-semibold mb-1">
                {t("results.title") || "Your Career Matches"}
              </Text>
              {results && (
                <Text className="text-neutral-500 text-[13px]">
                  {t("results.subtitle", {
                    count: results.answered_questions,
                    total: results.total_questions,
                    percentage: results.completion_percentage,
                  }) ||
                    `Based on ${results.answered_questions}/${results.total_questions} answers`}
                </Text>
              )}

              {results && (
                <View className="mt-4 flex-row">
                  <View className="mr-4">
                    <Text className="text-neutral-500 text-[11px]">
                      Matches
                    </Text>
                    <Text className="font-semibold text-neutral-900 text-base">
                      {recommendations.length}
                    </Text>
                  </View>
                  <View className="mr-4">
                    <Text className="text-neutral-500 text-[11px]">
                      Completion
                    </Text>
                    <Text className="font-semibold text-neutral-900 text-base">
                      {results.completion_percentage}%
                    </Text>
                  </View>
                  <View>
                    <Text className="text-neutral-500 text-[11px]">
                      Top match
                    </Text>
                    <Text className="font-semibold text-neutral-900 text-base">
                      {topRecommendations[0]?.match_percentage || 0}%
                    </Text>
                  </View>
                </View>
              )}
            </View>
          )}
          ListFooterComponent={() => (
            <View className="px-4 pb-8">
              {!showAllResults && recommendations.length > 5 && (
                <Button
                  title={
                    t("results.view_all", { count: recommendations.length }) ||
                    `View All ${recommendations.length} Matches`
                  }
                  variant="secondary"
                  onPress={handleViewAllCareers}
                  className="mb-4"
                />
              )}

              <Button
                title={t("results.retake") || "Retake Questionnaire"}
                variant="outline"
                onPress={handleRetakeQuiz}
              />
            </View>
          )}
          contentContainerStyle={{ paddingVertical: 0, paddingBottom: 32 }}
        />
      </BottomSafeScreen>
    </LanguageNavigationHandler>
  );
}
