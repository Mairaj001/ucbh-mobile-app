import { AutoRealtimeIndicator } from "@/components/realtime/RealtimeIndicator";

import useAuthStore from "@/features/auth/auth";
import { useQuestionnaireData } from "@/hooks/useQuestionnaire";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useQuestionnaireStore } from "@/stores/questionnaireStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
export default function QuestionnaireScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { t, i18nLanguage } = useLanguage();

  const [isAnimating, setIsAnimating] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Animation values for loading dots
  const [dotAnimations] = useState([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]);

  // Data layer
  const {
    questions,
    responses,
    loading: dataLoading,
    error: dataError,
    saveResponse,
    deleteResponse,
  } = useQuestionnaireData();

  // State management
  const {
    initializeQuestionnaire,
    currentQuestion,
    progress,
    navigation,
    goToNextQuestion,
    goToPreviousQuestion,
    answerQuestion,
    skipQuestion,
    completeQuestionnaire,
    startSession,
    error: storeError,
    isLoading: storeLoading,
    questions: storeQuestions,
  } = useQuestionnaireStore();

  // Consolidated initialization logic
  const initializeQuestionnaireData = useCallback(async () => {
    if (!dataLoading && questions.length > 0 && user?.id && !isInitialized) {
      try {
        console.log("Initializing questionnaire with:", {
          questionsCount: questions.length,
          responsesCount: responses?.size || 0,
          userId: user.id,
          storeQuestionsCount: storeQuestions.length,
          storeCurrentQuestion: currentQuestion?.id,
        });

        // Initialize the questionnaire store
        initializeQuestionnaire(questions, responses || []);

        // Start the session
        startSession(user.id);

        // Mark as initialized
        setIsInitialized(true);

        console.log("Questionnaire initialized successfully");
      } catch (error) {
        console.error("Failed to initialize questionnaire:", error);
        setIsInitialized(false);
      }
    }
  }, [
    dataLoading,
    questions,
    responses,
    user?.id,
    isInitialized,
    initializeQuestionnaire,
    startSession,
    storeQuestions.length,
    currentQuestion?.id,
  ]);

  // Single useEffect for initialization
  useEffect(() => {
    console.log("Initialization useEffect triggered", {
      dataLoading,
      questionsLength: questions.length,
      userId: user?.id,
      isInitialized,
      storeQuestionsLength: storeQuestions.length,
    });
    initializeQuestionnaireData();
  }, [
    initializeQuestionnaireData,
    dataLoading,
    questions.length,
    user?.id,
    isInitialized,
    storeQuestions.length,
    currentQuestion?.id,
  ]);

  // Reset initialization flag when user changes
  useEffect(() => {
    console.log("User changed, resetting initialization", { userId: user?.id });
    if (user?.id) {
      setIsInitialized(false);
    }
  }, [user?.id]);

  // Force re-initialization if store is empty but data is loaded
  useEffect(() => {
    if (
      !dataLoading &&
      questions.length > 0 &&
      user?.id &&
      storeQuestions.length === 0 &&
      !isInitialized
    ) {
      console.log("Store is empty, forcing re-initialization");
      setIsInitialized(false);
    }
  }, [
    dataLoading,
    questions.length,
    user?.id,
    storeQuestions.length,
    isInitialized,
  ]);

  // Monitor store state and ensure proper initialization
  useEffect(() => {
    if (
      !dataLoading &&
      questions.length > 0 &&
      user?.id &&
      isInitialized &&
      (!currentQuestion || !progress || !navigation)
    ) {
      console.log("Store state incomplete, triggering update", {
        hasCurrentQuestion: !!currentQuestion,
        hasProgress: !!progress,
        hasNavigation: !!navigation,
        storeQuestionsCount: storeQuestions.length,
      });

      // Force store update by calling initializeQuestionnaire again
      initializeQuestionnaire(questions, responses || []);
    }
  }, [
    dataLoading,
    questions.length,
    user?.id,
    isInitialized,
    currentQuestion,
    progress,
    navigation,
    storeQuestions.length,
    initializeQuestionnaire,
    responses,
    questions,
  ]);

  // Handle store rehydration - ensure computed properties are calculated
  useEffect(() => {
    if (
      !dataLoading &&
      questions.length > 0 &&
      user?.id &&
      storeQuestions.length > 0 &&
      storeQuestions.length === questions.length &&
      (!currentQuestion || !progress || !navigation)
    ) {
      console.log(
        "Store rehydrated but computed properties missing, forcing update"
      );

      // The store has data but computed properties are missing
      // This can happen after rehydration from storage
      // Force a re-initialization to recalculate everything
      initializeQuestionnaire(questions, responses || []);
    }
  }, [
    dataLoading,
    questions.length,
    user?.id,
    storeQuestions.length,
    currentQuestion,
    progress,
    navigation,
    initializeQuestionnaire,
    responses,
    questions,
  ]);

  // Final fallback: ensure store is properly initialized after all data is loaded
  useEffect(() => {
    if (
      !dataLoading &&
      questions.length > 0 &&
      user?.id &&
      isInitialized &&
      storeQuestions.length > 0 &&
      (!currentQuestion || !progress || !navigation)
    ) {
      console.log(
        "Final fallback: forcing store update for missing computed properties"
      );

      // This is a safety net to ensure the store is properly initialized
      // even if the previous attempts failed
      setTimeout(() => {
        initializeQuestionnaire(questions, responses || []);
      }, 100);
    }
  }, [
    dataLoading,
    questions.length,
    user?.id,
    isInitialized,
    storeQuestions.length,
    currentQuestion,
    progress,
    navigation,
    initializeQuestionnaire,
    responses,
    questions,
  ]);

  // Check if questionnaire is ready
  const isQuestionnaireReady = React.useMemo(() => {
    return (
      !dataLoading &&
      !storeLoading &&
      questions.length > 0 &&
      !!currentQuestion &&
      !!progress &&
      !!navigation &&
      isInitialized
    );
  }, [
    dataLoading,
    storeLoading,
    questions.length,
    currentQuestion,
    progress,
    navigation,
    isInitialized,
  ]);

  // Animate loading dots
  useEffect(() => {
    if (dataLoading || storeLoading) {
      const animateSequence = () => {
        const animations = dotAnimations.map((anim, index) =>
          Animated.sequence([
            Animated.delay(index * 200),
            Animated.timing(anim, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
            }),
            Animated.timing(anim, {
              toValue: 0,
              duration: 600,
              useNativeDriver: true,
            }),
          ])
        );

        Animated.loop(Animated.parallel(animations), {
          iterations: -1,
        }).start();
      };

      animateSequence();
    }
  }, [dataLoading, storeLoading, dotAnimations]);

  // Handle answer selection with optimistic updates
  const handleAnswer = async (answer: boolean) => {
    if (!currentQuestion || isAnimating) return;

    try {
      // 🚀 INSTANT UI UPDATE - Update store immediately for instant feedback
      answerQuestion(currentQuestion.id, answer);
      setIsAnimating(true);

      // 🎯 IMMEDIATE NAVIGATION - Don't wait for database
      if (!navigation.isLastQuestion) {
        // Small delay for visual feedback, then advance
        setTimeout(() => {
          goToNextQuestion();
          setIsAnimating(false);
        }, 150); // Much faster transition
      } else {
        setIsAnimating(false);
      }

      // 📡 BACKGROUND SAVE - Save to database in background (non-blocking)
      saveResponse(currentQuestion.id, answer).catch((error) => {
        console.error("Background save failed:", error);
        // TODO: Could implement retry logic or show subtle notification
        // For now, we keep the optimistic update since it's already applied
      });
    } catch (error: any) {
      console.error("Error handling answer:", error);
      setIsAnimating(false);
    }
  };

  // Handle skip question with instant feedback
  const handleSkip = async () => {
    if (!currentQuestion || isAnimating) return;

    try {
      // 🚀 INSTANT UPDATE - Skip immediately in store
      skipQuestion(currentQuestion.id);
      setIsAnimating(true);

      // 🎯 IMMEDIATE NAVIGATION
      if (!navigation.isLastQuestion) {
        setTimeout(() => {
          goToNextQuestion();
          setIsAnimating(false);
        }, 100); // Even faster for skip
      } else {
        setIsAnimating(false);
      }

      // 📡 BACKGROUND DELETE - Remove from database in background
      deleteResponse(currentQuestion.id).catch((error) => {
        console.error("Background delete failed:", error);
        // Skip already applied optimistically
      });
    } catch (error: any) {
      console.error("Error skipping question:", error);
      setIsAnimating(false);
    }
  };

  // Handle navigation with instant response
  const handleNext = () => {
    if (navigation.canGoForward && !isAnimating) {
      setIsAnimating(true);
      goToNextQuestion();
      setTimeout(() => setIsAnimating(false), 100); // Much faster
    }
  };

  const handlePrevious = () => {
    if (navigation.canGoBack && !isAnimating) {
      setIsAnimating(true);
      goToPreviousQuestion();
      setTimeout(() => setIsAnimating(false), 100); // Much faster
    }
  };

  // Handle completion
  const handleComplete = () => {
    Alert.alert(
      t("questionnaire.confirmComplete") || "Complete Assessment?",
      t("questionnaire.confirmCompleteMessage") ||
        "We will now show careers based on your answers. You can mark the ones you're interested in.",
      [
        {
          text: t("common.cancel") || "Cancel",
          style: "cancel",
        },
        {
          text: t("common.continue") || "Continue",
          onPress: () => {
            completeQuestionnaire();
            router.replace("/(modal)/career-interest-intro");
          },
        },
      ]
    );
  };

  // Handle back navigation
  const handleBackPress = () => {
    Alert.alert(
      t("questionnaire.exitAssessment") || "Exit Assessment?",
      t("questionnaire.exitMessage") ||
        "Your progress will be saved. You can continue later.",
      [
        {
          text: t("common.cancel") || "Cancel",
          style: "cancel",
        },
        {
          text: t("questionnaire.exitConfirm") || "Exit",
          onPress: () => router.back(),
        },
      ]
    );
  };

  // Handle retry - navigate back and return to try again
  const handleRetry = () => {
    router.back();
    // Small delay then navigate back to trigger a refresh
    setTimeout(() => {
      router.push("/questionnaire");
    }, 100);
  };

  // Loading state - now handled by the main ready check above

  // Error state
  if (dataError || storeError) {
    return (
      <View style={styles.errorContainer}>
        <View style={styles.errorContent}>
          <View style={styles.errorIconContainer}>
            <Text style={styles.errorEmoji}>⚠️</Text>
          </View>

          <Text style={styles.errorTitle}>
            {t("questionnaire.errorTitle") || "Something went wrong"}
          </Text>
          <Text style={styles.errorMessage}>
            We couldn&apos;t load your assessment. Please try again.
          </Text>

          <View style={styles.errorButtons}>
            <TouchableOpacity style={styles.backButton} onPress={handleRetry}>
              <Text style={styles.backButtonText}>Try Again</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Text style={styles.backButtonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  // No questions state
  if (!dataLoading && questions.length === 0) {
    return (
      <View style={styles.noQuestionsContainer}>
        <View style={styles.noQuestionsContent}>
          <View style={styles.noQuestionsIconContainer}>
            <Text style={styles.noQuestionsEmoji}>📝</Text>
          </View>

          <Text style={styles.noQuestionsTitle}>
            {t("questionnaire.noQuestions") || "No Questions Available"}
          </Text>
          <Text style={styles.noQuestionsMessage}>
            {t("questionnaire.noQuestionsMessage") ||
              "We're setting up your assessment. Please check back soon or contact support."}
          </Text>

          <TouchableOpacity
            style={styles.primaryActionButton}
            onPress={() => router.back()}
          >
            <Text style={styles.primaryActionButtonText}>
              {t("common.back") || "Go Back"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Main questionnaire interface
  if (!isQuestionnaireReady) {
    return (
      <View style={styles.loadingContainer}>
        <View>
          <Text className="text-2xl font-bold text-slate-600">
            {t("questionnaire.loading") || "Preparing Your Assessment"}
          </Text>
          <Text className="text-sm text-slate-600">
            {t("questionnaire.loadingMessage") ||
              "Creating personalized questions just for you"}
          </Text>

          <View style={styles.loadingDots}>
            {dotAnimations.map((anim, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.dot,
                  {
                    opacity: anim,
                    transform: [
                      {
                        scale: anim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.8, 1.2],
                        }),
                      },
                    ],
                  },
                ]}
              />
            ))}
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Modern gradient header */}
      <LinearGradient
        colors={["#FFFFFF", "#FFFFFF"]}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View className="flex flex-row items-center justify-between px-5">
          <TouchableOpacity onPress={handleBackPress}>
            <Ionicons name="arrow-back-outline" size={24} color="black" />
          </TouchableOpacity>

          <View className="flex flex-col">
            <Text className="text-2xl font-bold text-slate-600">
              {t("questionnaire.title") || "Career Assessment"}
            </Text>
            <Text className="text-sm text-slate-600">
              {t("questionnaire.instructions") ||
                "Discover your ideal career Path"}
            </Text>
          </View>

          <View className="flex flex-row items-center justify-center mt-2">
            <AutoRealtimeIndicator showLabel={false} />
          </View>
        </View>

        {/* Modern progress indicator */}
        {progress && (
          <View style={styles.progressSection}>
            <View style={styles.progressInfo}>
              <Text
                style={styles.progressText}
                className="text-sm text-slate-600 mt-5"
              >
                {t("questionnaire.question")} {progress.currentQuestion}{" "}
                {t("questionnaire.of")} {progress.totalQuestions}
              </Text>
              <Text
                style={styles.progressPercentage}
                className="text-sm text-slate-600 mt-5"
              >
                {progress.percentage}%
              </Text>
            </View>
            <View className="w-full h-1 bg-slate-200 rounded-full">
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${progress.percentage}%`,
                    backgroundColor: "#F59E0B",
                  },
                ]}
              />
            </View>
          </View>
        )}
      </LinearGradient>

      {/* Question content area */}
      <View style={styles.questionSection}>
        {currentQuestion && currentQuestion.id ? (
          <View style={styles.questionCard}>
            {/* Question Image */}
            <View style={styles.imageContainer}>
              <View style={styles.imageCard}>
                <Image
                  source={{
                    uri:
                      currentQuestion.image_url ||
                      "https://images.unsplash.com/photo-1608746200372-b84291ea2087?w=800&h=600&fit=crop&crop=center",
                  }}
                  className="w-full h-full rounded-lg"
                  resizeMode="cover"
                />
              </View>

              {/* Category badge overlaid on image */}
              <View style={styles.categoryBadgeOverlay}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryIcon}>👥</Text>
                  <Text style={styles.categoryText}>
                    {currentQuestion.category?.charAt(0).toUpperCase() +
                      currentQuestion.category?.slice(1) || "Category"}
                  </Text>
                </View>
              </View>
            </View>

            {/* Question text */}
            <View style={styles.questionTextContainer}>
              <Text style={styles.questionText}>
                {i18nLanguage === "en"
                  ? currentQuestion.question_text_en
                  : currentQuestion.question_text_fr ||
                    "I like working with children."}
              </Text>
            </View>

            {/* Answer buttons */}
            <View style={styles.answerSection}>
              <TouchableOpacity
                style={[
                  styles.answerButton,
                  styles.noButton,
                  currentQuestion.userAnswer === false &&
                    styles.selectedNoButton,
                ]}
                onPress={() => handleAnswer(false)}
                disabled={isAnimating}
                activeOpacity={0.8}
              >
                <View style={styles.answerIconContainer}>
                  <Text style={styles.noIcon}>✕</Text>
                </View>
                <Text style={styles.answerText}>{t("questionnaire.no")}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.answerButton,
                  styles.yesButton,
                  currentQuestion.userAnswer === true &&
                    styles.selectedYesButton,
                ]}
                onPress={() => handleAnswer(true)}
                disabled={isAnimating}
                activeOpacity={0.8}
              >
                <View style={styles.answerIconContainer}>
                  <Text style={styles.yesIcon}>✓</Text>
                </View>
                <Text style={styles.answerText}>{t("questionnaire.yes")}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}
      </View>

      {/* Bottom navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity
          style={styles.skipButton}
          onPress={handleSkip}
          disabled={isAnimating}
          activeOpacity={0.7}
        >
          <Text style={styles.skipButtonText}>
            {t("questionnaire.skip_this_question")}
          </Text>
        </TouchableOpacity>

        <View style={styles.navigationButtons}>
          <TouchableOpacity
            style={[
              styles.navButton,
              styles.backNavButton,
              (!navigation.canGoBack || isAnimating) && styles.disabledButton,
            ]}
            onPress={handlePrevious}
            disabled={!navigation.canGoBack || isAnimating}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.backNavText,
                (!navigation.canGoBack || isAnimating) && styles.disabledText,
              ]}
            >
              ← {t("common.back") || "Back"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.navButton,
              styles.nextNavButton,
              isAnimating && styles.disabledButton,
            ]}
            onPress={
              navigation.isLastQuestion &&
              currentQuestion &&
              currentQuestion.hasBeenAnswered
                ? handleComplete
                : handleNext
            }
            disabled={isAnimating}
            activeOpacity={0.8}
          >
            <Text
              style={[styles.nextNavText, isAnimating && styles.disabledText]}
            >
              {navigation.isLastQuestion &&
              currentQuestion &&
              currentQuestion.hasBeenAnswered
                ? `${t("questionnaire.complete")}`
                : `${t("questionnaire.next")} →`}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  // Loading state
  loadingContainer: {
    flex: 1,

    justifyContent: "center",
    alignItems: "center",
  },

  loadingContent: {
    alignItems: "center",
    paddingHorizontal: 40,
  },
  loadingIconContainer: {
    position: "relative",
    marginBottom: 32,
  },
  loadingIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 3,
  },
  loadingEmoji: {
    fontSize: 32,
  },
  loadingRipple: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    top: 0,
    left: 0,
  },
  loadingRippleDelay: {
    width: 100,
    height: 100,
    borderRadius: 50,
    top: -10,
    left: -10,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },

  loadingDots: {
    flexDirection: "row",
    gap: 12,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "rgba(255, 255, 255, 0.6)",
  },

  // Error state
  errorContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  errorContent: {
    alignItems: "center",
  },
  errorIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#FEF2F2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  errorEmoji: {
    fontSize: 32,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 12,
    textAlign: "center",
  },
  errorMessage: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 32,
  },
  errorButtons: {
    gap: 16,
    width: "100%",
  },

  backButton: {
    backgroundColor: "#F3F4F6",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: "center",
  },
  backButtonText: {
    color: "#374151",
    fontSize: 16,
    fontWeight: "600",
  },

  // No questions state
  noQuestionsContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  noQuestionsContent: {
    alignItems: "center",
  },
  noQuestionsIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#F0F9FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  noQuestionsEmoji: {
    fontSize: 32,
  },
  noQuestionsTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 12,
    textAlign: "center",
  },
  noQuestionsMessage: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 32,
  },
  primaryActionButton: {
    backgroundColor: "#3B82F6",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: "center",
    minWidth: 200,
  },
  primaryActionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  // Header
  headerGradient: {
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 5,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headerBackButton: {
    width: 30,
    height: 30,
    borderRadius: 22,
    backgroundColor: "#000000" + "20",
    justifyContent: "center",
    alignItems: "center",
  },
  headerBackIcon: {
    fontSize: 20,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginTop: 2,
  },
  headerRight: {
    width: 44,
    alignItems: "flex-end",
  },

  // Progress
  progressSection: {
    paddingHorizontal: 20,
  },
  progressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "500",
  },
  progressPercentage: {
    fontSize: 12,

    fontWeight: "700",
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 2,
  },

  // Question section
  questionSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 32,
  },
  questionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.1,
    shadowRadius: 32,
    elevation: 16,
  },

  // Image section
  imageContainer: {
    position: "relative",
    height: 200,
    marginBottom: 24,
  },
  imageCard: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    alignItems: "center",
  },
  imagePlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  imageEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  imageText: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "600",
  },
  categoryBadgeOverlay: {
    position: "absolute",
    top: 16,
    left: 16,
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  categoryIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  categoryText: {
    fontSize: 12,
    color: "#1E40AF",
    fontWeight: "600",
  },

  // Question text section
  questionTextContainer: {
    paddingHorizontal: 32,
    paddingBottom: 32,
  },
  questionText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    lineHeight: 32,
    textAlign: "center",
  },
  answerSection: {
    flexDirection: "row",
    gap: 12, // Reduced gap for tighter layout
    paddingHorizontal: 24, // Reduced padding for better mobile experience
    paddingBottom: 24,
  },

  // Base answer button styling
  answerButton: {
    display: "flex",
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    alignItems: "center",
    paddingVertical: 8, // Increased vertical padding for better touch target
    paddingHorizontal: 16,
    borderRadius: 16, // Slightly less rounded for modern look
    borderWidth: 2,
    // Subtle shadow for depth
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  // No button styling - Clean red theme
  noButton: {
    backgroundColor: "#FFFFFF", // Clean white background
    borderColor: "#E5E7EB", // Light gray border by default
  },

  // Yes button styling - Clean green theme
  yesButton: {
    backgroundColor: "#FFFFFF", // Clean white background
    borderColor: "#E5E7EB", // Light gray border by default
  },

  // Selected state styling
  selectedButton: {
    shadowColor: "#000",
    borderColor: "#F59E0B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },

  // Selected No button
  selectedNoButton: {
    backgroundColor: "#FEF2F2", // Light red background
    borderColor: "#EF4444", // Red border
    shadowColor: "#EF4444",
    shadowOpacity: 0.15,
  },

  // Selected Yes button
  selectedYesButton: {
    backgroundColor: "#F0FDF4", // Light green background
    borderColor: "#10B981", // Green border
    shadowColor: "#10B981",
    shadowOpacity: 0.15,
  },

  // Icon container - Modern circular design
  answerIconContainer: {
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#F9FAFB", // Subtle background
  },

  // Selected icon containers
  selectedNoIconContainer: {
    backgroundColor: "#FEE2E2", // Light red background for selected
  },

  selectedYesIconContainer: {
    backgroundColor: "#DCFCE7", // Light green background for selected
  },

  // Icon styling
  noIcon: {
    fontSize: 20, // Slightly smaller for balance
    color: "#DC2626",
    fontWeight: "700",
  },

  yesIcon: {
    fontSize: 20, // Slightly smaller for balance
    color: "#059669",
    fontWeight: "700",
  },

  // Text styling - Clean and professional
  answerText: {
    fontSize: 16, // Reduced for cleaner look
    fontWeight: "600",
    color: "#1F2937", // Darker gray for better contrast
    letterSpacing: 0.3, // Slight letter spacing for readability
  },

  // Selected text styling
  selectedAnswerText: {
    color: "#111827", // Even darker when selected
    fontWeight: "700", // Bolder when selected
  },

  // Bottom navigation
  // bottomNavigation: {
  //   backgroundColor: "#FFFFFF",
  //   borderTopLeftRadius: 32,
  //   borderTopRightRadius: 32,
  //   shadowColor: "#000",
  //   shadowOffset: { width: 0, height: -8 },
  //   shadowOpacity: 0.1,
  //   shadowRadius: 16,
  //   elevation: 16,
  // },
  // skipButton: {
  //   alignItems: "center",

  //   marginBottom: 20,
  // },
  // skipButtonText: {
  //   fontSize: 16,
  //   color: "#6B7280",
  //   fontWeight: "500",
  // },
  // navigationButtons: {
  //   flexDirection: "row",
  //   gap: 16,
  // },
  // navButton: {
  //   flex: 1,

  //   borderRadius: 16,
  //   alignItems: "center",
  // },
  // backNavButton: {
  //   backgroundColor: "#F3F4F6",
  // },
  // nextNavButton: {
  //   backgroundColor: "#F59E0B",
  // },
  // backNavText: {
  //   fontSize: 16,
  //   color: "#6B7280",
  //   fontWeight: "600",
  // },
  // nextNavText: {
  //   fontSize: 16,
  //   color: "#FFFFFF",
  //   fontWeight: "600",
  // },
  // instructionText: {
  //   fontSize: 14,
  //   color: "#9CA3AF",
  //   textAlign: "center",
  //   fontWeight: "500",
  // },

  // Bottom navigation container
  bottomNavigation: {
    paddingHorizontal: 24,
  },

  // Skip button - cleaner & modern
  skipButton: {
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 18,
    marginBottom: 10,
    borderRadius: 14,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  skipButtonText: {
    fontSize: 14,
    color: "#64748B", // Neutral gray-blue
    fontWeight: "600",
    letterSpacing: 0.3,
  },

  // Navigation buttons container
  navigationButtons: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 24,
  },

  // Base navigation button
  navButton: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },

  // Back button
  backNavButton: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1.4,
    borderColor: "#E2E8F0",
  },

  // Next button - primary
  nextNavButton: {
    backgroundColor: "#2563EB", // Slightly deeper modern blue
    borderWidth: 1.4,
    borderColor: "#2563EB",
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  // Complete button - success
  completeNavButton: {
    backgroundColor: "#16A34A", // Vibrant green
    borderWidth: 1.4,
    borderColor: "#16A34A",
    shadowColor: "#16A34A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  // Text styles for navigation buttons
  backNavText: {
    fontSize: 16,
    color: "#475569",
    fontWeight: "600",
    letterSpacing: 0.3,
  },

  nextNavText: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "600",
    letterSpacing: 0.3,
  },

  // Disabled states
  disabledButton: {
    opacity: 0.45,
    shadowOpacity: 0,
    elevation: 0,
  },
  disabledText: {
    opacity: 0.5,
  },

  // Loading state
  buttonLoading: {
    opacity: 0.75,
  },

  // Hover states (for web)
  navButtonHover: {
    transform: [{ scale: 0.97 }],
  },

  // Helper text
  helperText: {
    fontSize: 12,
    color: "#94A3B8",
    textAlign: "center",
    fontWeight: "400",
    marginTop: 8,
    fontStyle: "italic",
  },

  debugInfo: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 20,
    alignSelf: "center",
    width: "90%",
  },
  debugText: {
    fontSize: 14,
    color: "#FFFFFF",
    textAlign: "center",
  },
});
