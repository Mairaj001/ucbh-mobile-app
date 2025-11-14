// Modern Aesthetic Career Detail Screen

import { LanguageNavigationHandler } from "@/components/navigation/LanguageNavigationHandler";

import { useCareerDetail } from "@/hooks/useCareerResults";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { TEER_LEVELS } from "@/types/career-results";
import { FontAwesome6 } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  Image,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function CareerDetailScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { language } = useLanguage();
  const { id } = useLocalSearchParams();

  const careerId = typeof id === "string" ? parseInt(id, 10) : null;
  const { career, loading, error } = useCareerDetail(careerId);

  const handleLinkPress = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        console.warn("Cannot open URL:", url);
      }
    } catch (error) {
      console.error("Error opening URL:", error);
    }
  };

  if (loading) {
    return (
      <LanguageNavigationHandler>
        <View className="flex-1 bg-white">
          <StatusBar style="dark" />
          <View className="flex-1 justify-center items-center px-8">
            <View className="w-16 h-16 rounded-2xl bg-slate-100 items-center justify-center mb-6">
              <Ionicons name="documents-outline" size={28} color="#64748B" />
            </View>
            <Text className="text-xl font-semibold text-slate-800 mb-2">
              Loading Career Details
            </Text>
            <Text className="text-slate-500 text-center">
              Gathering comprehensive information...
            </Text>
          </View>
        </View>
      </LanguageNavigationHandler>
    );
  }

  if (error || !career) {
    return (
      <LanguageNavigationHandler>
        <View className="flex-1 bg-white">
          <StatusBar style="dark" />
          <View className="flex-1 justify-center items-center px-8">
            <View className="w-16 h-16 rounded-2xl bg-red-50 items-center justify-center mb-6">
              <FontAwesome6 name="face-frown" size={28} color="#EF4444" />
            </View>
            <Text className="text-xl font-semibold text-slate-800 text-center mb-3">
              Career Not Found
            </Text>
            <Text className="text-slate-500 text-center mb-8 leading-6">
              We couldn&apos;t locate this career opportunity. Let&apos;s get
              you back on track.
            </Text>
            <TouchableOpacity
              className="bg-slate-900 px-8 py-4 rounded-2xl"
              onPress={() => router.back()}
            >
              <Text className="text-white font-semibold text-base">
                ← Back to Search
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </LanguageNavigationHandler>
    );
  }

  const title = language === "FR" ? career.title_fr : career.title_en;
  const description =
    language === "FR" ? career.description_fr : career.description_en;
  const teerInfo = TEER_LEVELS[career.teer];
  const teerTitle = language === "FR" ? teerInfo?.title_fr : teerInfo?.title_en;
  const teerDescription =
    language === "FR" ? teerInfo?.description_fr : teerInfo?.description_en;

  return (
    <LanguageNavigationHandler>
      <View className="flex-1 bg-white">
        <StatusBar style="light" />

        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
          {/* Hero Section */}
          <View className="relative h-72">
            <Image
              source={{ uri: career.image_url }}
              className="w-full h-full"
              resizeMode="cover"
            />
            <View className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            {/* Navigation */}
            <TouchableOpacity
              className="absolute top-16 left-6 w-12 h-12 rounded-2xl bg-black/20 backdrop-blur-md items-center justify-center border border-white/20"
              onPress={() => router.back()}
            >
              <FontAwesome6 name="arrow-left" size={18} color="white" />
            </TouchableOpacity>

            {/* Hero Content */}
            <View className="absolute bottom-0 left-0 right-0 p-6 pb-8">
              <View className="flex-row items-center mb-4 space-x-3">
                <View className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                  <Text className="text-white font-semibold text-sm">
                    TEER {career.teer}
                  </Text>
                </View>
                {career.job_outlook && (
                  <View className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                    <Text className="text-sm text-white capitalize font-semibold">
                      {career.job_outlook.replace("_", " ")} Outlook
                    </Text>
                  </View>
                )}
              </View>
              <Text className="text-white text-3xl font-bold leading-tight">
                {title}
              </Text>
            </View>
          </View>

          {/* Content Container */}
          <View className="px-6 py-8 -mt-6 bg-white rounded-t-3xl relative z-10 shadow-lg shadow-slate-100">
            {/* Overview Section */}
            <View className="mb-10">
              <View className="flex-row items-center mb-6">
                <View className="w-10 h-10 rounded-2xl bg-slate-100 items-center justify-center mr-4">
                  <AntDesign name="eye" size={20} color="#64748B" />
                </View>
                <Text className="text-xl font-semibold text-slate-900">
                  Overview
                </Text>
              </View>
              <Text className="text-slate-600 leading-7 text-base">
                {description}
              </Text>
            </View>

            {/* Classification Section */}
            <View className="mb-10">
              <View className="flex-row items-center mb-6">
                <View className="w-10 h-10 rounded-2xl bg-emerald-50 items-center justify-center mr-4">
                  <FontAwesome6 name="award" size={20} color="#10B981" />
                </View>
                <Text className="text-xl font-semibold text-slate-900">
                  Classification
                </Text>
              </View>
              <View className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <Text className="text-lg font-semibold text-slate-900 mb-3">
                  TEER {career.teer} • {teerTitle}
                </Text>
                <Text className="text-slate-600 leading-6 mb-4 text-base">
                  {teerDescription}
                </Text>
                <View className="bg-white rounded-xl p-4 border border-slate-200">
                  <Text className="text-slate-500 text-xs font-medium mb-1 uppercase tracking-wide">
                    Typical Education
                  </Text>
                  <Text className="text-slate-900 font-semibold">
                    {teerInfo?.education_typical}
                  </Text>
                </View>
              </View>
            </View>

            {/* Responsibilities Section */}
            {career.responsibilities?.length > 0 && (
              <View className="mb-10">
                <View className="flex-row items-center mb-6">
                  <View className="w-10 h-10 rounded-2xl bg-amber-50 items-center justify-center mr-4">
                    <FontAwesome6 name="list-check" size={20} color="#F59E0B" />
                  </View>
                  <Text className="text-xl font-semibold text-slate-900">
                    Key Responsibilities
                  </Text>
                </View>
                <View className="space-y-3">
                  {career.responsibilities.map((responsibility, index) => (
                    <View key={index} className="flex-row items-start">
                      <View className="w-2 h-2 rounded-full bg-amber-500 mt-3 mr-4 flex-shrink-0" />
                      <Text className="text-slate-700 leading-6 flex-1 text-base">
                        {responsibility}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Education Requirements Section */}
            {career.education_requirements?.length > 0 && (
              <View className="mb-10">
                <View className="flex-row items-center mb-6">
                  <View className="w-10 h-10 rounded-2xl bg-blue-50 items-center justify-center mr-4">
                    <FontAwesome6
                      name="graduation-cap"
                      size={20}
                      color="#3B82F6"
                    />
                  </View>
                  <Text className="text-xl font-semibold text-slate-900">
                    Education & Training
                  </Text>
                </View>
                <View className="space-y-3">
                  {career.education_requirements.map((requirement, index) => (
                    <View key={index} className="flex-row items-start">
                      <View className="w-2 h-2 rounded-full bg-blue-500 mt-3 mr-4 flex-shrink-0" />
                      <Text className="text-slate-700 leading-6 flex-1 text-base">
                        {requirement}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Education Pathways Section */}
            {career.education_pathways?.length > 0 && (
              <View className="mb-10">
                <View className="flex-row items-center mb-6">
                  <View className="w-10 h-10 rounded-2xl bg-purple-50 items-center justify-center mr-4">
                    <FontAwesome6 name="route" size={20} color="#8B5CF6" />
                  </View>
                  <Text className="text-xl font-semibold text-slate-900">
                    Education Pathways
                  </Text>
                </View>
                <View className="space-y-4">
                  {career.education_pathways.map((pathway, index) => (
                    <View
                      key={pathway.id}
                      className="bg-slate-50 rounded-2xl p-6 border border-slate-100"
                    >
                      <Text className="text-lg font-semibold text-slate-900 mb-2">
                        {pathway.program_name}
                      </Text>
                      <Text className="text-slate-600 mb-4 text-base">
                        {pathway.institution_name}
                      </Text>

                      <View className="flex-row items-center mb-6 space-x-4">
                        {pathway.location && (
                          <View className="flex-row items-center bg-white rounded-xl px-3 py-2 border border-slate-200">
                            <FontAwesome6
                              name="location-dot"
                              size={14}
                              color="#8B5CF6"
                            />
                            <Text className="text-slate-700 font-medium ml-2 text-sm">
                              {pathway.location}
                            </Text>
                          </View>
                        )}
                        {pathway.duration && (
                          <View className="flex-row items-center bg-white rounded-xl px-3 py-2 border border-slate-200">
                            <FontAwesome6
                              name="clock"
                              size={14}
                              color="#8B5CF6"
                            />
                            <Text className="text-slate-700 font-medium ml-2 text-sm">
                              {pathway.duration}
                            </Text>
                          </View>
                        )}
                      </View>

                      {pathway.link && (
                        <TouchableOpacity
                          className="bg-slate-900 rounded-2xl px-6 py-3 self-start"
                          onPress={() => handleLinkPress(pathway.link!)}
                        >
                          <View className="flex-row items-center">
                            <Text className="text-white font-semibold mr-2">
                              Learn More
                            </Text>
                            <FontAwesome6
                              name="arrow-right"
                              size={14}
                              color="white"
                            />
                          </View>
                        </TouchableOpacity>
                      )}
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Similar Careers Section */}
            {career.similar_careers?.length > 0 && (
              <View className="mb-8">
                <View className="flex-row items-center mb-6">
                  <View className="w-10 h-10 rounded-2xl bg-slate-100 items-center justify-center mr-4">
                    <FontAwesome6 name="users" size={20} color="#64748B" />
                  </View>
                  <Text className="text-xl font-semibold text-slate-900">
                    Similar Careers
                  </Text>
                </View>
                <View className="space-y-3">
                  {career.similar_careers.map((similarCareer, index) => {
                    const similarTitle =
                      language === "FR"
                        ? similarCareer.title_fr
                        : similarCareer.title_en;
                    return (
                      <TouchableOpacity
                        key={similarCareer.id}
                        className="bg-slate-50 rounded-2xl p-5 border border-slate-100"
                        onPress={() =>
                          router.push(`/career/${similarCareer.id}`)
                        }
                      >
                        <View className="flex-row items-center justify-between">
                          <View className="flex-1">
                            <Text className="text-base font-semibold text-slate-900 mb-2">
                              {similarTitle}
                            </Text>
                            <View className="bg-white rounded-xl px-3 py-1 self-start border border-slate-200">
                              <Text className="text-amber-600 font-semibold text-xs">
                                TEER {similarCareer.teer}
                              </Text>
                            </View>
                          </View>
                          <View className="w-8 h-8 rounded-full bg-white items-center justify-center border border-slate-200 ml-4">
                            <FontAwesome6
                              name="arrow-right"
                              size={14}
                              color="#64748B"
                            />
                          </View>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    </LanguageNavigationHandler>
  );
}
