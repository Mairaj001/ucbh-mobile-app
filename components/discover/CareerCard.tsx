import { Career } from "@/hooks/useDiscoverCareers";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface CareerCardProps {
  career: Career;
  onPress: (career: Career) => void;
}

export function CareerCard({ career, onPress }: CareerCardProps) {
  const { language } = useLanguage();

  const title = language === "FR" ? career.title_fr : career.title_en;
  const description =
    language === "FR" ? career.description_fr : career.description_en;

  const getPlaceholderImage = (careerTitle: string) => {
    return `https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=240&fit=crop&crop=center&auto=format&q=80`;
  };

  const getTeerConfig = (teer: number) => {
    switch (teer) {
      case 0: // Management
        return { color: "#312E81", bg: "#E0E7FF", label: "Management" }; // Indigo
      case 1: // Professional
        return { color: "#047857", bg: "#D1FAE5", label: "Professional" }; // Emerald
      case 2: // Technical
        return { color: "#0369A1", bg: "#E0F2FE", label: "Technical" }; // Cyan/Sky
      case 3: // Intermediate
        return { color: "#475569", bg: "#F1F5F9", label: "Intermediate" }; // Slate
      case 4: // Semi-skilled
        return { color: "#A16207", bg: "#FEFCE8", label: "Semi-skilled" }; // Yellow-Brown
      case 5: // Labour
        return { color: "#52525B", bg: "#F4F4F5", label: "Labour" }; // Zinc
      default:
        return { color: "#6B7280", bg: "#F3F4F6", label: "General" }; // Gray fallback
    }
  };
  const getOutlookConfig = (outlook: string | null) => {
    switch (outlook) {
      case "excellent":
        return { color: "#166534", bg: "#DCFCE7", icon: "trending-up" }; // Dark Green
      case "very_good":
        return { color: "#057A55", bg: "#DEF7EC", icon: "arrow-up" }; // Strong Emerald
      case "good":
        return { color: "#0E7490", bg: "#CFFAFE", icon: "arrow-up" }; // Cyan
      case "fair":
        return { color: "#B45309", bg: "#FEF3C7", icon: "minus" }; // Amber
      case "poor":
        return { color: "#B91C1C", bg: "#FEE2E2", icon: "trending-down" }; // Deep Red
      default:
        return { color: "#6B7280", bg: "#F3F4F6", icon: "help" }; // Neutral Gray
    }
  };

  const formatOutlookText = (outlook: string | null) => {
    if (!outlook) return "N/A";
    return outlook
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const teerConfig = getTeerConfig(career.teer);
  const outlookConfig = getOutlookConfig(career.job_outlook);

  return (
    <TouchableOpacity
      onPress={() => onPress(career)}
      activeOpacity={0.95}
      className="mx-4 my-2"
    >
      <View className="bg-white rounded-3xl overflow-hidden border border-neutral-200">
        {/* Enhanced Image Header */}
        <View className="relative h-48">
          <Image
            source={{
              uri:
                career.image_url ||
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=center",
            }}
            className="w-full h-full rounded-t-lg"
            resizeMode="cover"
          />

          {/* Enhanced Badges */}
          <View className="absolute top-4 left-4 right-4 flex-row justify-between items-start">
            {/* TEER Badge */}
            <View
              className="px-3 py-1 rounded-xl shadow-sm"
              style={{
                backgroundColor: teerConfig.bg + "90",
                borderWidth: 1,
                borderColor: teerConfig.color,
              }}
            >
              <View className="flex-row items-center">
                <View
                  className="w-2.5 h-2.5 rounded-full mr-2"
                  style={{ backgroundColor: teerConfig.color }}
                />
                <Text
                  className="text-xs font-bold"
                  style={{ color: teerConfig.color }}
                >
                  TEER {career.teer}
                </Text>
              </View>
            </View>

            {/* Job Outlook Badge */}
            {career.job_outlook && (
              <View
                className="px-3 py-1 rounded-xl shadow-sm"
                style={{
                  backgroundColor: outlookConfig.bg + "90",
                  borderWidth: 1,
                  borderColor: outlookConfig.color,
                }}
              >
                <View className="flex-row items-center">
                  <FontAwesome6
                    name={outlookConfig.icon as any}
                    size={10}
                    color={outlookConfig.color}
                    style={{ marginRight: 6 }}
                  />
                  <Text
                    className="text-xs font-bold"
                    style={{ color: outlookConfig.color }}
                  >
                    {formatOutlookText(career.job_outlook)}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Enhanced Content */}
        <View className="p-6">
          {/* Title Section */}
          <View className="mb-4">
            <Text
              numberOfLines={2}
              className="text-xl font-bold mb-2"
              style={{
                color: "#1F2937",
                lineHeight: 28,
                letterSpacing: -0.3,
              }}
            >
              {title}
            </Text>

            <Text
              numberOfLines={2}
              className="text-sm leading-6"
              style={{
                color: "#6B7280",
                lineHeight: 20,
              }}
            >
              {description}
            </Text>
          </View>

          {/* Professional Stats Row */}
          <View className="flex-row items-center justify-between">
            {/* Left Side - Career Stats */}
            <View className="flex-row items-center space-x-6">
              {/* Responsibilities */}
              {career.responsibilities.length > 0 && (
                <View className="flex-row items-center gap-2">
                  <View
                    className="w-8 h-8 rounded-xl items-center justify-center "
                    style={{ backgroundColor: "#F1F5F9" }}
                  >
                    <FontAwesome6 name="list-check" size={14} color="#64748B" />
                  </View>
                  <View className="flex flex-row gap-2 justify-center items-center">
                    <Text
                      className="text-base font-bold"
                      style={{ color: "#1F2937" }}
                    >
                      {career.responsibilities.length}
                    </Text>
                    <Text
                      className="text-xs font-medium"
                      style={{ color: "#9CA3AF" }}
                    >
                      Key Tasks
                    </Text>
                  </View>
                </View>
              )}

              {/* Education Requirements */}
              {career.education_requirements.length > 0 && (
                <View className="ml-4 flex-row items-center gap-2">
                  <View
                    className="w-8 h-8 rounded-xl items-center justify-center "
                    style={{ backgroundColor: "#F1F5F9" }}
                  >
                    <FontAwesome6
                      name="graduation-cap"
                      size={14}
                      color="#64748B"
                    />
                  </View>
                  <View className="flex flex-row gap-2 justify-center items-center">
                    <Text
                      className="text-base font-bold"
                      style={{ color: "#1F2937" }}
                    >
                      {career.education_requirements.length}
                    </Text>
                    <Text
                      className="text-xs font-medium"
                      style={{ color: "#9CA3AF" }}
                    >
                      Pathways
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>

          {/* View Details Row */}
          <View className=" w-full">
            <View className="flex-row justify-end w-full">
              <TouchableOpacity
                className="flex-row items-center px-3 w-full "
                onPress={() => onPress(career)}
                activeOpacity={0.7}
              >
                <Text
                  className="text-xs font-medium text-center w-full mr-2"
                  style={{ color: "#64748B", textAlign: "right" }}
                >
                  View Details
                </Text>
                <FontAwesome6 name="chevron-right" size={12} color="#64748B" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
