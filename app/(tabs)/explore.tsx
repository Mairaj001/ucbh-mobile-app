import { CareerCard } from "@/components/discover/CareerCard";
import { CareerCardSkeleton } from "@/components/discover/CareerCardSkeleton";
import { FiltersSection } from "@/components/discover/FiltersSection";
import { SearchInput } from "@/components/discover/SearchInput";
import { ScrollableScreen } from "@/components/layout/ScreenWrapper";
import { LanguageNavigationHandler } from "@/components/navigation/LanguageNavigationHandler";

import { Career, useDiscoverCareers } from "@/hooks/useDiscoverCareers";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { FontAwesome6 } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useCallback, useMemo } from "react";
import { FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";

export default function DiscoverScreen() {
  const { t } = useLanguage();

  const {
    careers,
    loading,
    error,
    filters,
    setFilters,
    refresh,
    hasMore,
    loadMore,
  } = useDiscoverCareers();

  const handleSearchChange = useCallback(
    (search: string) => {
      setFilters({ search });
    },
    [setFilters]
  );

  const handleFiltersChange = useCallback(
    (newFilters: Partial<typeof filters>) => {
      setFilters(newFilters);
    },
    [setFilters]
  );

  const handleCareerPress = useCallback((career: Career) => {
    router.push(`/career/${career.id}`);
  }, []);

  const renderCareerItem = useCallback(
    ({ item }: { item: Career }) => (
      <CareerCard career={item} onPress={handleCareerPress} />
    ),
    [handleCareerPress]
  );

  const renderHeader = useMemo(
    () => (
      <View>
        {/* Clean Hero Section */}
        <View
          style={[
            styles.heroSection,
            {
              backgroundColor: "#FFFFFF",
            },
          ]}
        >
          <View style={styles.heroContent}>
            <View style={[styles.heroIconContainer]}>
              <FontAwesome6 name="compass" size={34} color="#6B7280" />
            </View>
            <Text style={[styles.heroTitle, { color: "#1F2937" }]}>
              {t("discover.title")}
            </Text>
            <Text style={[styles.heroSubtitle, { color: "#6B7280" }]}>
              {t("discover.subtitle")}
            </Text>
          </View>
        </View>

        {/* Search Section */}
        <View style={styles.searchSection}>
          <SearchInput
            value={filters.search}
            onSearchChange={handleSearchChange}
          />
        </View>

        {/* Filters Section */}
        <FiltersSection
          filters={filters}
          onFiltersChange={handleFiltersChange}
        />

        {/* Results Count */}
        {!loading && careers.length > 0 && (
          <View style={styles.resultsContainer}>
            <View
              style={[
                styles.resultsBadge,
                {
                  borderColor: "#E2E8F0",
                },
              ]}
            >
              <Text style={[styles.resultsText, { color: "#1F2937" }]}>
                {careers.length} results found
              </Text>
            </View>
          </View>
        )}
      </View>
    ),
    [
      t,
      filters.search,
      careers.length,
      loading,
      handleSearchChange,
      handleFiltersChange,
    ]
  );

  const renderFooter = useCallback(() => {
    if (!hasMore || careers.length === 0) {
      return (
        <View style={styles.endContainer}>
          <Text style={[styles.endText, { color: "#6B7280" }]}>
            {t("discover.endOfResults")}
          </Text>
        </View>
      );
    }

    if (loading) {
      return (
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, { color: "#6B7280" }]}>
            {t("discover.loadingMore")}
          </Text>
        </View>
      );
    }

    return null;
  }, [hasMore, careers.length, loading, t]);

  const renderEmptyState = useCallback(() => {
    if (loading) return null;

    return (
      <View style={styles.emptyContainer}>
        <View
          style={[
            styles.emptyIconContainer,
            {
              backgroundColor: "#F1F5F9",
            },
          ]}
        >
          <FontAwesome6 name="magnifying-glass" size={24} color={"#64748B"} />
        </View>
        <Text style={[styles.emptyTitle, { color: "#1F2937" }]}>
          {filters.search ? "No results found" : "No careers available"}
        </Text>
        <Text style={[styles.emptySubtitle, { color: "#6B7280" }]}>
          {filters.search
            ? "Try adjusting your search or filters"
            : "Check back later for new opportunities"}
        </Text>
      </View>
    );
  }, [loading, filters.search]);

  const renderSkeleton = useCallback(
    () => (
      <View style={styles.skeletonContainer}>
        {Array.from({ length: 3 }).map((_, index) => (
          <CareerCardSkeleton key={index} />
        ))}
      </View>
    ),
    []
  );

  const handleLoadMore = useCallback(() => {
    if (hasMore && !loading) {
      loadMore();
    }
  }, [hasMore, loading, loadMore]);

  // Error state
  if (error && careers.length === 0) {
    return (
      <LanguageNavigationHandler>
        <ScrollableScreen backgroundColor={"#F8FAFC"}>
          <View style={styles.errorContainer}>
            <View
              style={[
                styles.errorIconContainer,
                {
                  backgroundColor: "#FEE2E2",
                },
              ]}
            >
              <FontAwesome6
                name="exclamation-triangle"
                size={24}
                color={"#DC2626"}
              />
            </View>
            <Text style={[styles.errorTitle, { color: "#1F2937" }]}>
              Something went wrong
            </Text>
            <Text style={[styles.errorSubtitle, { color: "#6B7280" }]}>
              Please try again later or contact support if the problem persists.
            </Text>
          </View>
        </ScrollableScreen>
      </LanguageNavigationHandler>
    );
  }

  // Loading state
  if (loading && careers.length === 0) {
    return (
      <LanguageNavigationHandler>
        <ScrollableScreen backgroundColor={"#F8FAFC"}>
          {renderHeader}
          {renderSkeleton()}
        </ScrollableScreen>
      </LanguageNavigationHandler>
    );
  }

  return (
    <LanguageNavigationHandler>
      <ScrollableScreen
        backgroundColor={"#F8FAFC"}
        refreshControl={
          <RefreshControl
            refreshing={loading && careers.length === 0}
            onRefresh={refresh}
            tintColor={"#3B82F6"}
            colors={["#3B82F6"]}
          />
        }
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        <FlatList
          data={careers}
          renderItem={renderCareerItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={renderEmptyState}
          ListFooterComponent={renderFooter}
          scrollEnabled={false}
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      </ScrollableScreen>
    </LanguageNavigationHandler>
  );
}

const styles = StyleSheet.create({
  // Hero Section - Clean and minimal
  heroSection: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    borderRadius: 12,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.05)",
  },
  heroContent: {
    alignItems: "center",
  },
  heroIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
    opacity: 0.7,
  },

  // Search Section
  searchSection: {
    marginBottom: 8,
  },

  // Results Section
  resultsContainer: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  resultsBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  resultsText: {
    fontSize: 14,
    fontWeight: "500",
  },

  // Skeleton
  skeletonContainer: {
    paddingTop: 16,
  },

  // Empty State - Minimal and clean
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 12,
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 280,
    opacity: 0.7,
  },

  // Error State
  errorContainer: {
    alignItems: "center",
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  errorIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 12,
  },
  errorSubtitle: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 300,
    opacity: 0.7,
  },

  // Loading More
  loadingContainer: {
    alignItems: "center",
    paddingVertical: 24,
  },
  loadingText: {
    fontSize: 14,
    fontWeight: "500",
    opacity: 0.7,
  },

  // End Message
  endContainer: {
    alignItems: "center",
    paddingVertical: 24,
  },
  endText: {
    fontSize: 14,
    fontWeight: "500",
    opacity: 0.7,
  },
});
