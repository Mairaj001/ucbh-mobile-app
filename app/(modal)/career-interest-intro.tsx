
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useRouter } from "expo-router";
import React from "react";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../../constants/Theme";


export default function CareerInterestIntroModal() {
  const router = useRouter();
  const { t } = useLanguage();

  const handleContinue = () => {
    router.replace("/interest-review");
  };

  const handleSkip = () => {
    router.replace("/results?calculate=true");
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.title}>{t("interest.intro.title") || "Tailor your results"}</Text>
        <Text style={styles.subtitle}>{t("interest.intro.subtitle") || "We’ll show careers based on your answers. Mark the ones you’re interested in to personalize your results."}</Text>
      </View>
      <View style={styles.bodySection}>
        <View style={styles.bodyCard}>
          <Text style={styles.bodyText}>{t("interest.intro.body") || "Press Continue to review your top matches one by one. Choose whether you’re interested in each career."}</Text>
        </View>
      </View>
      <View style={styles.buttonSection}>
        <TouchableOpacity
          onPress={handleContinue}
          activeOpacity={0.85}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryButtonText}>{t("common.continue") || "Continue"}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleSkip}
          activeOpacity={0.85}
          style={styles.secondaryButton}
        >
          <Text style={styles.secondaryButtonText}>{t("interest.intro.skip") || "Not now"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface.light,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 0,
    justifyContent: 'flex-start',
  },
  headerSection: {
    paddingHorizontal: 28,
    paddingBottom: 12,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text.light,
    marginBottom: 8,
    letterSpacing: 0.1,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text.muted,
    marginBottom: 0,
    lineHeight: 22,
  },
  bodySection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  bodyCard: {
    backgroundColor: Colors.surface.light,
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 8,
    width: '100%',
  },
  bodyText: {
    fontSize: 16,
    color: Colors.text.default,
    lineHeight: 24,
    textAlign: 'left',
  },
  buttonSection: {
    paddingHorizontal: 28,
    paddingBottom: 32,
  },
  primaryButton: {
    backgroundColor: Colors.primary[500],
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 16,
    marginBottom: 12,
    shadowColor: Colors.primary[500],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 2,
  },
  primaryButtonText: {
    color: '#111',
    fontWeight: 'bold',
    fontSize: 17,
    letterSpacing: 0.2,
  },
  secondaryButton: {
    backgroundColor: Colors.surface.light,
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 14,
    borderWidth: 1.5,
    borderColor: Colors.primary[500],
  },
  secondaryButtonText: {
    color: Colors.primary[500],
    fontWeight: '600',
    fontSize: 16,
  },
});
