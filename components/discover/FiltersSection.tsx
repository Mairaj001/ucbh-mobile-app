// Professional FiltersSection Component


import { DiscoverFilters } from "@/hooks/useDiscoverCareers";
import { useLanguage } from "@/lib/i18n/LanguageProvider";


import {
  Animated,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Professional SearchInput Component

import { FontAwesome6 } from "@expo/vector-icons";
import React, { useCallback, useEffect, useState } from "react";

interface FiltersSectionProps {
  filters: DiscoverFilters;
  onFiltersChange: (filters: Partial<DiscoverFilters>) => void;
}

const TEER_LEVELS = [0, 1, 2, 3, 4, 5];
const OUTLOOK_LEVELS = [
  "poor",
  "fair",
  "good",
  "very_good",
  "excellent",
] as const;
const SORT_OPTIONS = [
  { key: "relevance", label: "discover.sort.relevance" },
  { key: "teer", label: "discover.sort.teer" },
  { key: "title", label: "discover.sort.title" },
] as const;

// Enhanced color configuration
const getTeerConfig = (teer: number) => {
  switch (teer) {
    case 0:
      return { color: "#1E40AF", bg: "#EFF6FF", label: "Management" };
    case 1:
      return { color: "#059669", bg: "#ECFDF5", label: "Professional" };
    case 2:
      return { color: "#7C3AED", bg: "#F5F3FF", label: "Technical" };
    case 3:
      return { color: "#DC2626", bg: "#FEF2F2", label: "Intermediate" };
    case 4:
      return { color: "#D97706", bg: "#FFFBEB", label: "Semi-skilled" };
    case 5:
      return { color: "#374151", bg: "#F9FAFB", label: "Labour" };
    default:
      return { color: "#6B7280", bg: "#F9FAFB", label: "General" };
  }
};

const getOutlookConfig = (outlook: string) => {
  switch (outlook) {
    case "excellent":
      return { color: "#065F46", bg: "#ECFDF5" };
    case "very_good":
      return { color: "#0E7490", bg: "#F0F9FF" };
    case "good":
      return { color: "#1D4ED8", bg: "#EFF6FF" };
    case "fair":
      return { color: "#B45309", bg: "#FFFBEB" };
    case "poor":
      return { color: "#991B1B", bg: "#FEF2F2" };
    default:
      return { color: "#6B7280", bg: "#F9FAFB" };
  }
};

export function FiltersSection({
  filters,
  onFiltersChange,
}: FiltersSectionProps) {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
   
  const textColor =  "black";

  const toggleExpanded = () => setIsExpanded(!isExpanded);

  const toggleTeerLevel = (level: number) => {
    const newTeerLevels = filters.teerLevels.includes(level)
      ? filters.teerLevels.filter((l) => l !== level)
      : [...filters.teerLevels, level];
    onFiltersChange({ teerLevels: newTeerLevels });
  };

  const toggleOutlookLevel = (level: string) => {
    const newOutlookLevels = filters.outlookLevels.includes(level)
      ? filters.outlookLevels.filter((l) => l !== level)
      : [...filters.outlookLevels, level];
    onFiltersChange({ outlookLevels: newOutlookLevels });
  };

  const toggleSortOrder = () => {
    onFiltersChange({
      sortOrder: filters.sortOrder === "asc" ? "desc" : "asc",
    });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      teerLevels: [],
      outlookLevels: [],
      sortBy: "relevance",
      sortOrder: "desc",
    });
  };

  const hasActiveFilters =
    filters.teerLevels.length > 0 || filters.outlookLevels.length > 0;

  const activeFiltersCount =
    filters.teerLevels.length + filters.outlookLevels.length;

  return (
    <View className="mx-4 mb-4">
      <View
        className={`rounded-xl border overflow-hidden ${
          "bg-white border-gray-200"
        }`}
      >
        {/* Clean Header */}
        <TouchableOpacity
          className="flex-row justify-between items-center px-5 py-4"
          onPress={toggleExpanded}
          activeOpacity={0.7}
        >
          <View className="flex-row items-center flex-1">
            <FontAwesome6
              name="sliders"
              size={16}
              color={ "#6B7280"}
            />

            <View className="flex-1 ml-3">
              <Text
                style={{ color: "#111827" }}
                className="text-base font-medium"
              >
                {t("discover.filters.title")}
              </Text>
              {hasActiveFilters && (
                <Text
                  className="text-xs mt-0.5"
                  style={{
                    color:  "#6B7280",
                  }}
                >
                  {activeFiltersCount} active
                </Text>
              )}
            </View>

            {hasActiveFilters && (
              <View className="w-6 h-6 rounded-full bg-blue-600 items-center justify-center mr-3">
                <Text className="text-white text-xs font-medium">
                  {activeFiltersCount}
                </Text>
              </View>
            )}
          </View>

          <FontAwesome6
            name={isExpanded ? "chevron-up" : "chevron-down"}
            size={16}
            color={ "#6B7280"}
          />
        </TouchableOpacity>

        {/* Expandable Content */}
        {isExpanded && (
          <Animated.View
            className={`border-t ${
              "border-gray-200"
            }`}
          >
            <ScrollView
              showsVerticalScrollIndicator={false}
              nestedScrollEnabled={true}
              contentContainerStyle={{ paddingBottom: 16 }}
              style={{ maxHeight: 400 }}
            >
              <View className="p-5">
                {/* TEER Levels */}
                <View className="mb-6">
                  <Text
                    style={{ color: '#111827' }}
                    className="text-sm font-medium mb-3"
                  >
                    {t("discover.filters.teerLevels")}
                  </Text>

                  <View className="flex-row flex-wrap gap-2">
                    {TEER_LEVELS.map((level) => {
                      const isActive = filters.teerLevels.includes(level);
                      const config = getTeerConfig(level);

                      return (
                        <TouchableOpacity
                          key={level}
                          className="px-3 py-2 rounded-lg border min-w-[70px] items-center"
                          style={
                            isActive
                              ? {
                                  backgroundColor: config.color,
                                  borderColor: config.color,
                                }
                              : {
                                  backgroundColor:
                                   
                                       "#F9FAFB",
                                  borderColor:
                                     "#E5E7EB",
                                }
                          }
                          onPress={() => toggleTeerLevel(level)}
                          activeOpacity={0.8}
                        >
                          <Text
                            className="text-sm font-medium"
                            style={{
                              color: isActive ? "white" : '#111827',
                            }}
                          >
                            TEER {level}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>

                {/* Job Outlook */}
                <View className="mb-6">
                  <Text
                    style={{ color: textColor }}
                    className="text-sm font-medium mb-3"
                  >
                    {t("discover.filters.jobOutlook")}
                  </Text>

                  <View className="flex-row flex-wrap gap-2">
                    {OUTLOOK_LEVELS.map((level) => {
                      const isActive = filters.outlookLevels.includes(level);
                      const config = getOutlookConfig(level);

                      return (
                        <TouchableOpacity
                          key={level}
                          className="px-3 py-2 rounded-lg border items-center"
                          style={
                            isActive
                              ? {
                                  backgroundColor: config.color,
                                  borderColor: config.color,
                                }
                              : {
                                  backgroundColor:
                                     "#F9FAFB",
                                  borderColor:
                                  
                                       "#E5E7EB",
                                }
                          }
                          onPress={() => toggleOutlookLevel(level)}
                          activeOpacity={0.8}
                        >
                          <Text
                            className="text-sm font-medium capitalize"
                            style={{
                              color: isActive ? "white" : textColor,
                            }}
                          >
                            {level.replace("_", " ")}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>

                {/* Sorting */}
                <View className="mb-6">
                  <Text
                    style={{ color: textColor }}
                    className="text-sm font-medium mb-3"
                  >
                    Sort By
                  </Text>

                  {/* Sort Options */}
                  <View className="flex-row flex-wrap gap-2 mb-4">
                    {SORT_OPTIONS.map((option) => {
                      const isActive = filters.sortBy === option.key;
                      return (
                        <TouchableOpacity
                          key={option.key}
                          className="px-3 py-2 rounded-lg border min-w-[80px] items-center"
                          style={
                            isActive
                              ? {
                                  backgroundColor: "#1D4ED8",
                                  borderColor: "#1D4ED8",
                                }
                              : {
                                  backgroundColor:
                                
                                       "#F9FAFB",
                                  borderColor:
                                     "#E5E7EB",
                                }
                          }
                          onPress={() =>
                            onFiltersChange({ sortBy: option.key as any })
                          }
                          activeOpacity={0.8}
                        >
                          <Text
                            className="text-sm font-medium"
                            style={{
                              color: isActive ? "white" : textColor,
                            }}
                          >
                            {option.key === "relevance"
                              ? "Relevance"
                              : option.key === "teer"
                                ? "TEER Level"
                                : "Title"}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {/* Sort Order */}
                  <TouchableOpacity
                    className="flex-row items-center justify-between px-4 py-3 rounded-lg border"
                    style={{
                      backgroundColor:
                         "#F9FAFB",
                      borderColor:
                        "#E5E7EB",
                    }}
                    onPress={toggleSortOrder}
                    activeOpacity={0.8}
                  >
                    <View className="flex-row items-center">
                      <FontAwesome6
                        name={
                          filters.sortOrder === "asc"
                            ? "arrow-up"
                            : "arrow-down"
                        }
                        size={16}
                        color={"#6B7280"}
                      />
                      <Text
                        className="text-sm font-medium ml-3"
                        style={{ color: textColor }}
                      >
                        {filters.sortOrder === "asc"
                          ? "Ascending"
                          : "Descending"}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>

                {/* Clear Filters */}
                {hasActiveFilters && (
                  <View
                    className={`pt-4 border-t ${
                      "border-gray-200"
                    }`}
                  >
                    <TouchableOpacity
                      className="flex-row items-center justify-center px-4 py-3 rounded-lg border"
                      style={{
                        backgroundColor: "#FEF2F2",
                        borderColor: "#FECACA",
                      }}
                      onPress={clearAllFilters}
                      activeOpacity={0.8}
                    >
                      <FontAwesome6 name="trash" size={16} color="#DC2626" />
                      <Text className="text-sm font-medium text-red-600 ml-2">
                        Clear All ({activeFiltersCount})
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </ScrollView>
          </Animated.View>
        )}
      </View>
    </View>
  );
}

interface SearchInputProps {
  value: string;
  onSearchChange: (search: string) => void;
  placeholder?: string;
}

const DEBOUNCE_DELAY = 300;

export function SearchInput({
  value,
  onSearchChange,
  placeholder,
}: SearchInputProps) {
  const { t } = useLanguage();
  const [localValue, setLocalValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);

  const textColor =  "black";
  const colorScheme =  "light";

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) onSearchChange(localValue);
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [localValue, value, onSearchChange]);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
  }, []);

  const handleClear = useCallback(() => {
    setLocalValue("");
    onSearchChange("");
  }, [onSearchChange]);

  return (
    <View className="mx-4 mb-4">
      <View
        className={`flex-row items-center rounded-xl px-4 py-3 border ${
          isFocused
            ? "border-blue-500 bg-white"
            :  "border-gray-300 bg-white"
        }`}
      >
        {/* Search Icon */}
        <FontAwesome6
          name="magnifying-glass"
          size={18}
          color={
            isFocused
              ? "#3B82F6"
              :  "#6B7280"
          }
        />

        {/* Input */}
        <TextInput
          className="flex-1 text-base ml-3"
          style={{ color: textColor }}
          value={localValue}
          onChangeText={setLocalValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder || t("discover.searchPlaceholder")}
          placeholderTextColor={"#9CA3AF"}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          selectionColor="#3B82F6"
        />

        {/* Clear Button */}
        {localValue.length > 0 && (
          <TouchableOpacity
            className={`w-6 h-6 rounded-full items-center justify-center ${
               "bg-gray-200"
            }`}
            onPress={handleClear}
            activeOpacity={0.7}
          >
            <FontAwesome6 name="xmark" size={12} color={textColor} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
