import useAuthStore from "@/features/auth/auth";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { setCareerInterest, supabase } from "@/services/supabase";
import { useQuestionnaireStore } from "@/stores/questionnaireStore";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function InterestReviewScreen() {
  const router = useRouter();
  const { t, i18nLanguage } = useLanguage();
  const { user } = useAuthStore();
  const { interestedCareerIds, markInterest, resetInterests } =
    useQuestionnaireStore();
  const [careers, setCareers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    let isMounted = true;
    (async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("careers")
        .select(
          "id,title_en,title_fr,description_en,description_fr,teer,job_outlook,image_url"
        )
        .eq("is_active", true)
        .order("id", { ascending: true });
      if (!error && isMounted) {
        setCareers(data || []);
      }
      setLoading(false);
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  const filtered = useMemo(() => careers, [careers]);

  const [index, setIndex] = useState(0);

  const current = filtered[index];
  const total = filtered.length;

  const onPick = async (isInterested: boolean) => {
    if (!current) return;
    markInterest(current.id, isInterested);
    await setCareerInterest(current.id, isInterested);
    const next = index + 1;
    if (next < total) {
      setIndex(next);
    } else {
      // Finished → show results filtered by interested
      router.replace("/results?filter=interested");
    }
  };

  const onBack = () => {
    if (index > 0) setIndex(index - 1);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Loading careers…</Text>
      </View>
    );
  }

  if (!current) {
    // If no recommendations available, fallback to results
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <TouchableOpacity
          onPress={() => router.replace("/results?calculate=true")}
          style={{
            backgroundColor: "#2563EB",
            paddingVertical: 14,
            paddingHorizontal: 22,
            borderRadius: 14,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700" }}>
            {t("common.continue") || "Continue"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const title = i18nLanguage === "fr" ? current.title_fr : current.title_en;
  const description =
    i18nLanguage === "fr" ? current.description_fr : current.description_en;

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={["#FFFFFF", "#FFFFFF"]}
        style={{ paddingTop: 60, paddingBottom: 24, paddingHorizontal: 5 }}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View className="flex flex-row items-center justify-between px-5">
          <TouchableOpacity onPress={onBack}>
            <Text style={{ fontSize: 18 }}>←</Text>
          </TouchableOpacity>

          <View className="flex flex-col">
            <Text className="text-2xl font-bold text-slate-600">
              {t("interest.title") || "Career Interest"}
            </Text>
            <Text className="text-sm text-slate-600">
              {t("interest.subtitle") || "Mark whether you’re interested"}
            </Text>
          </View>

          <View style={{ width: 24 }} />
        </View>

        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Text style={{ fontSize: 12, fontWeight: "500" }}>
              {t("interest.step") || "Career"} {index + 1}{" "}
              {t("questionnaire.of") || "of"} {total}
            </Text>
            <Text style={{ fontSize: 12, fontWeight: "700" }}>
              {Math.round(((index + 1) / Math.max(1, total)) * 100)}%
            </Text>
          </View>
          <View className="w-full h-1 bg-slate-200 rounded-full">
            <View
              style={{
                height: "100%",
                backgroundColor: "#F59E0B",
                width: `${Math.round(((index + 1) / Math.max(1, total)) * 100)}%`,
              }}
            />
          </View>
        </View>
      </LinearGradient>

      <View style={{ flex: 1, paddingHorizontal: 20, paddingVertical: 32 }}>
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            overflow: "hidden",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 16 },
            shadowOpacity: 0.1,
            shadowRadius: 32,
            elevation: 16,
          }}
        >
          <View style={{ height: 200, backgroundColor: "#F8FAFC" }}>
            <Image
              source={{
                uri:
                  current.image_url ||
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=center",
              }}
              style={{ width: "100%", height: "100%" }}
              resizeMode="cover"
            />
          </View>

          <View style={{ paddingHorizontal: 32, paddingVertical: 24 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                color: "#111827",
                textAlign: "center",
                marginBottom: 8,
              }}
            >
              {title}
            </Text>
            <Text
              style={{ fontSize: 14, color: "#6B7280", textAlign: "center" }}
              numberOfLines={3}
            >
              {description}
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              gap: 12,
              paddingHorizontal: 24,
              paddingBottom: 24,
            }}
          >
            <TouchableOpacity
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 14,
                borderRadius: 16,
                borderWidth: 2,
                backgroundColor: "#FFFFFF",
                borderColor: "#E5E7EB",
              }}
              onPress={() => onPick(false)}
              activeOpacity={0.85}
            >
              <Text style={{ color: "#DC2626", fontWeight: "700" }}>✕</Text>
              <Text
                style={{ fontSize: 16, fontWeight: "600", color: "#1F2937" }}
              >
                {t("interest.no") || "Not interested"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 14,
                borderRadius: 16,
                borderWidth: 2,
                backgroundColor: "#FFFFFF",
                borderColor: "#E5E7EB",
              }}
              onPress={() => onPick(true)}
              activeOpacity={0.85}
            >
              <Text style={{ color: "#059669", fontWeight: "700" }}>✓</Text>
              <Text
                style={{ fontSize: 16, fontWeight: "600", color: "#1F2937" }}
              >
                {t("interest.yes") || "Yes, interested"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
