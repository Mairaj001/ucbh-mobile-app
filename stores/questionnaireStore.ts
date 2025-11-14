import {
    Question,
    QuestionCategory,
    QuestionWithAnswer,
    QuestionnaireNavigation,
    QuestionnaireProgress,
    QuestionnaireSession,
} from '@/types/questionnaire';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface QuestionnaireStore {
  // Core data
  questions: Question[];
  currentQuestionIndex: number;
  responses: Map<number, boolean>;
  
  // Session data
  session: QuestionnaireSession | null;
  startedAt: Date | null;
  lastAnsweredAt: Date | null;
  
  // UI state
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  
  // Computed properties
  currentQuestion: QuestionWithAnswer | null;
  progress: QuestionnaireProgress | null;
  navigation: QuestionnaireNavigation;
  isCompleted: boolean;
  
  // Career interest flow
  interestedCareerIds: number[];
  markInterest: (careerId: number, interested: boolean) => void;
  resetInterests: () => void;
  setInterests: (ids: number[]) => void;
  
  // Actions
  initializeQuestionnaire: (questions: Question[], existingResponses: Map<number, boolean>) => void;
  setCurrentQuestion: (index: number) => void;
  goToNextQuestion: () => void;
  goToPreviousQuestion: () => void;
  goToQuestion: (questionId: number) => void;
  answerQuestion: (questionId: number, answer: boolean) => void;
  skipQuestion: (questionId: number) => void;
  setLoading: (loading: boolean) => void;
  setSaving: (saving: boolean) => void;
  setError: (error: string | null) => void;
  completeQuestionnaire: () => void;
  resetQuestionnaire: () => void;
  
  // Session management
  startSession: (userId: string) => void;
  updateSession: () => void;
  pauseSession: () => void;
  resumeSession: () => void;
  
  // Internal computations
  computeProgress: () => QuestionnaireProgress | null;
  computeNavigation: () => QuestionnaireNavigation;
  computeCurrentQuestion: () => QuestionWithAnswer | null;
}

export const useQuestionnaireStore = create<QuestionnaireStore>()(
  persist(
    (set, get) => ({
      // Initial state
      questions: [],
      currentQuestionIndex: 0,
      responses: new Map(),
      session: null,
      startedAt: null,
      lastAnsweredAt: null,
      isLoading: false,
      isSaving: false,
      error: null,
      currentQuestion: null,
      progress: null,
      navigation: {
        canGoBack: false,
        canGoForward: false,
        canSkip: true,
        isFirstQuestion: true,
        isLastQuestion: false,
        nextQuestionId: null,
        previousQuestionId: null,
      },
      isCompleted: false,
      interestedCareerIds: [],

      // Actions
      initializeQuestionnaire: (questions, existingResponses) => {
        // Always start at first unanswered, or 0 if all answered
        let startIndex = 0;
        if (existingResponses.size > 0) {
          for (let i = 0; i < questions.length; i++) {
            if (!existingResponses.has(questions[i].id)) {
              startIndex = i;
              break;
            }
          }
          // If all questions are answered, go to 0 (restart)
          if (startIndex === 0 && existingResponses.size === questions.length) {
            startIndex = 0;
          }
        }
        
        // Set the basic state first
        set({
          questions,
          responses: new Map(existingResponses),
          currentQuestionIndex: startIndex,
          error: null,
        });
        
        // Now compute and set the computed properties directly
        const newState = get();
        set({
          currentQuestion: newState.computeCurrentQuestion(),
          progress: newState.computeProgress(),
          navigation: newState.computeNavigation(),
        });
      },

      setCurrentQuestion: (index) => {
        const { questions } = get();
        const clampedIndex = Math.max(0, Math.min(index, questions.length - 1));
        
        set({
          currentQuestionIndex: clampedIndex,
        });
        
        get().updateSession();
      },

      goToNextQuestion: () => {
        const { currentQuestionIndex, questions } = get();
        const nextIndex = Math.min(currentQuestionIndex + 1, questions.length - 1);
        get().setCurrentQuestion(nextIndex);
      },

      goToPreviousQuestion: () => {
        const { currentQuestionIndex } = get();
        const prevIndex = Math.max(currentQuestionIndex - 1, 0);
        get().setCurrentQuestion(prevIndex);
      },

      goToQuestion: (questionId) => {
        const { questions } = get();
        const questionIndex = questions.findIndex(q => q.id === questionId);
        if (questionIndex !== -1) {
          get().setCurrentQuestion(questionIndex);
        }
      },

      answerQuestion: (questionId, answer) => {
        const { responses } = get();
        const newResponses = new Map(responses);
        newResponses.set(questionId, answer);
        
        set({
          responses: newResponses,
          lastAnsweredAt: new Date(),
        });
        
        get().updateSession();
      },

      skipQuestion: (questionId) => {
        const { responses } = get();
        const newResponses = new Map(responses);
        newResponses.delete(questionId);
        
        set({
          responses: newResponses,
        });
        
        get().updateSession();
      },

      setLoading: (loading) => set({ isLoading: loading }),
      setSaving: (saving) => set({ isSaving: saving }),
      setError: (error) => set({ error }),

      completeQuestionnaire: () => {
        const { questions, responses, session } = get();
        const isComplete = responses.size === questions.length && questions.length > 0;
        
        if (isComplete && session) {
          set({
            session: {
              ...session,
              isCompleted: true,
              lastAnsweredAt: new Date(),
            },
            isCompleted: true,
          });
        }
      },

      resetQuestionnaire: () => {
        set({
          currentQuestionIndex: 0,
          responses: new Map(),
          session: null,
          startedAt: null,
          lastAnsweredAt: null,
          isCompleted: false,
          error: null,
          interestedCareerIds: [],
        });
      },

      // Career interest actions
      markInterest: (careerId, interested) => {
        const { interestedCareerIds } = get();
        const setIds = new Set(interestedCareerIds);
        if (interested) {
          setIds.add(careerId);
        } else {
          setIds.delete(careerId);
        }
        set({ interestedCareerIds: Array.from(setIds) });
      },
      resetInterests: () => set({ interestedCareerIds: [] }),
      setInterests: (ids) => set({ interestedCareerIds: Array.from(new Set(ids)) }),

      startSession: (userId) => {
        const { questions } = get();
        const now = new Date();
        
        // Calculate category progress
        const categoryProgress: Record<QuestionCategory, { answered: number; total: number }> = {} as any;
        const categories = [...new Set(questions.map(q => q.category))];
        
        categories.forEach(category => {
          const categoryQuestions = questions.filter(q => q.category === category);
          categoryProgress[category] = {
            answered: 0,
            total: categoryQuestions.length,
          };
        });

        const session: QuestionnaireSession = {
          userId,
          currentQuestionIndex: 0,
          totalQuestions: questions.length,
          answers: new Map(),
          startedAt: now,
          lastAnsweredAt: null,
          isCompleted: false,
          categoryProgress,
        };

        set({
          session,
          startedAt: now,
        });
        
        // Now that session is created, update it to calculate computed properties
        get().updateSession();
      },

      updateSession: () => {
        const state = get();
        const { session, responses, currentQuestionIndex, questions } = state;
        
        if (!session) {
          // If no session, just compute the basic properties
          set({
            currentQuestion: state.computeCurrentQuestion(),
            progress: state.computeProgress(),
            navigation: state.computeNavigation(),
          });
          return;
        }

        // Update category progress
        const updatedCategoryProgress = { ...session.categoryProgress };
        Object.keys(updatedCategoryProgress).forEach(category => {
          const categoryQuestions = questions.filter(q => q.category === category);
          const answered = categoryQuestions.filter(q => responses.has(q.id)).length;
          updatedCategoryProgress[category as QuestionCategory] = {
            answered,
            total: updatedCategoryProgress[category as QuestionCategory].total,
          };
        });

        const updatedSession: QuestionnaireSession = {
          ...session,
          currentQuestionIndex,
          answers: new Map(responses),
          categoryProgress: updatedCategoryProgress,
          isCompleted: responses.size === questions.length && questions.length > 0,
        };

        set({
          session: updatedSession,
          currentQuestion: state.computeCurrentQuestion(),
          progress: state.computeProgress(),
          navigation: state.computeNavigation(),
          isCompleted: updatedSession.isCompleted,
        });
      },

      pauseSession: () => {
        // Store current state for resuming later
        get().updateSession();
      },

      resumeSession: () => {
        // Restore state and continue
        get().updateSession();
      },

      // Computed property calculations
      computeProgress: () => {
        const { questions, responses, currentQuestionIndex } = get();
        if (questions.length === 0) return null;
        
        const currentQuestion = questions[currentQuestionIndex];
        if (!currentQuestion) return null;
        
        const totalQuestions = questions.length;
        const answeredQuestions = responses.size;
        // Prevent NaN if totalQuestions is 0
        const percentage = totalQuestions > 0 ? Math.round((answeredQuestions / totalQuestions) * 100) : 0;
        // Calculate category progress
        const categoryQuestions = questions.filter(q => q.category === currentQuestion.category);
        const categoryAnswered = categoryQuestions.length > 0 ? categoryQuestions.filter(q => responses.has(q.id)).length : 0;
        const categoryProgress = categoryQuestions.length > 0 ? Math.round((categoryAnswered / categoryQuestions.length) * 100) : 0;
        // Estimate time remaining (assume 30 seconds per question)
        const remainingQuestions = totalQuestions - answeredQuestions;
        const estimatedTimeRemaining = Math.max(1, Math.round((remainingQuestions * 0.5))); // 0.5 minutes per question
        return {
          currentQuestion: currentQuestionIndex + 1,
          totalQuestions,
          percentage,
          currentCategory: currentQuestion.category,
          questionsInCategory: categoryQuestions.length,
          categoryProgress,
          estimatedTimeRemaining,
        };
      },

      computeNavigation: () => {
        const { questions, currentQuestionIndex } = get();
        
        if (questions.length === 0) {
          return {
            canGoBack: false,
            canGoForward: false,
            canSkip: false,
            isFirstQuestion: true,
            isLastQuestion: false,
            nextQuestionId: null,
            previousQuestionId: null,
          };
        }

        const isFirstQuestion = currentQuestionIndex === 0;
        const isLastQuestion = currentQuestionIndex === questions.length - 1;
        const canGoBack = !isFirstQuestion;
        const canGoForward = !isLastQuestion;
        const canSkip = true; // Allow skipping any question

        const nextQuestionId = !isLastQuestion ? questions[currentQuestionIndex + 1]?.id || null : null;
        const previousQuestionId = !isFirstQuestion ? questions[currentQuestionIndex - 1]?.id || null : null;

        return {
          canGoBack,
          canGoForward,
          canSkip,
          isFirstQuestion,
          isLastQuestion,
          nextQuestionId,
          previousQuestionId,
        };
      },

      computeCurrentQuestion: () => {
        const { questions, currentQuestionIndex, responses } = get();
        
        if (questions.length === 0 || currentQuestionIndex >= questions.length) {
          return null;
        }

        const question = questions[currentQuestionIndex];
        
        return {
          ...question,
          userAnswer: responses.get(question.id),
          hasBeenAnswered: responses.has(question.id),
        };
      },
    }),
    {
      name: 'questionnaire-storage',
      partialize: (state) => ({
        currentQuestionIndex: state.currentQuestionIndex,
        responses: Array.from(state.responses.entries()), // Convert Map to array for serialization
        session: state.session,
        startedAt: state.startedAt,
        lastAnsweredAt: state.lastAnsweredAt,
        interestedCareerIds: state.interestedCareerIds,
      }),
      onRehydrateStorage: () => (state) => {
        try {
          if (state && (state as any).responses && Array.isArray((state as any).responses)) {
            // Convert array back to Map
            (state as any).responses = new Map((state as any).responses);
          }
          if (state && (state as any).startedAt && typeof (state as any).startedAt === 'string') {
            (state as any).startedAt = new Date((state as any).startedAt);
          }
          if (state && (state as any).lastAnsweredAt && typeof (state as any).lastAnsweredAt === 'string') {
            (state as any).lastAnsweredAt = new Date((state as any).lastAnsweredAt);
          }
          if (state && !(state as any).interestedCareerIds) {
            (state as any).interestedCareerIds = [];
          }
          
          // Note: Computed properties will be recalculated on next store access
          // The component will trigger updateSession when it detects missing computed properties
        } catch (error) {
          console.warn('Failed to rehydrate questionnaire storage:', error);
        }
      }
    }
  )
);
