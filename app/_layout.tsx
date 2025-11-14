import useAuthStore from "@/features/auth/auth";
import { useColorScheme } from "@/hooks/useColorScheme";
import { useSupabaseDeepLinks } from "@/hooks/useSupabaseDeepLinks";
import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import "react-native-reanimated";
import "../global.css";

import "@/lib/i18n"; // Initialize i18n
import { LanguageProvider, useLanguage } from "@/lib/i18n/LanguageProvider";
import { RealtimeProvider } from "@/lib/realtime/RealtimeProvider";
import { StatusBar } from "expo-status-bar";

function AuthContextProvider({ children }: { children: React.ReactNode }) {
  const { user, initialize, loading } = useAuthStore();
  const { isInitialized: langReady, isFirstTime } = useLanguage();
  const segments = useSegments();
  const router = useRouter();

  // Initialize deep link handling for Supabase
  useSupabaseDeepLinks();

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    const inAuthGroup = segments[0] === "(auth)";
    const inLangScreen = segments[0] === "language-selection";

    console.log("AuthContextProvider segments:", segments);
    console.log(
      "isFirstTime:",
      isFirstTime,
      "user:",
      !!user,
      "loading:",
      loading
    );

    if (!loading && langReady) {
      if (isFirstTime && !inLangScreen) {
        // 👈 First time user → go to language selection
        console.log("First time user, redirecting to language selection");
        router.replace("/language-selection");
      } else if (!isFirstTime && !user && !inAuthGroup && !inLangScreen) {
        // Language chosen but no auth → go to sign in
        console.log("Language chosen, redirecting to sign in");
        router.replace("/(auth)/sign-in");
      } else if (user && (inAuthGroup || inLangScreen)) {
        // Authenticated → go to main app
        console.log("User authenticated, redirecting to main app");
        router.replace("/(tabs)");
      }
    }
  }, [user, loading, langReady, isFirstTime, segments, router]);

  return <>{children}</>;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <LanguageProvider>
      <AuthContextProvider>
        <RealtimeProvider>
          <Stack>
            {/* Language selection screen - shown first for new users */}
            <Stack.Screen
              name="language-selection"
              options={{ headerShown: false }}
            />
            {/* Auth screens - shown after language selection */}
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />

            {/* Main app tabs - shown after authentication */}
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="career/[id]" options={{ headerShown: false }} />
            <Stack.Screen name="results" options={{ headerShown: false }} />
            <Stack.Screen
              name="interest-review"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="(modal)/career-interest-intro"
              options={{
                presentation: "transparentModal",
                headerShown: false,
                animation: "fade_from_bottom",
                contentStyle: { backgroundColor: "white" },
              }}
            />
            <Stack.Screen
              name="(modal)/update-profile"
              options={{
                presentation: "transparentModal",
                gestureEnabled: true,
                gestureDirection: "vertical",
                headerTitle: "View Trip",
                headerShown: false,
                animation: "fade_from_bottom",
                contentStyle: { backgroundColor: "white" },
              }}
            />
            <Stack.Screen
              name="(modal)/change-password-otp"
              options={{
                presentation: "modal",
                headerShown: false,
                animation: "fade_from_bottom",
                contentStyle: { backgroundColor: "white" },
              }}
            />
            <Stack.Screen
              name="(modal)/change-password-fields"
              options={{
                presentation: "modal",
                headerShown: false,
                animation: "fade_from_bottom",
                contentStyle: { backgroundColor: "white" },
              }}
            />
            <Stack.Screen name="+not-found" />
          </Stack>
          <StatusBar style="dark" />
        </RealtimeProvider>
      </AuthContextProvider>
    </LanguageProvider>
  );
}
