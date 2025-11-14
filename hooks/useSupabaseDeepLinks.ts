import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import supabase from "../services/supabase";

export function useSupabaseDeepLinks() {
  const router = useRouter();

  useEffect(() => {
    const handleDeepLink = async (event: { url: string }) => {
      const { url } = event;
      console.log("🔗 Deep link received:", url);

      // Check if this is a reset password link
      if (url.includes('reset-password')) {
        console.log("🔄 Processing reset password deep link...");
        
        try {
          // Get the session after the deep link is processed
          const { data, error } = await supabase.auth.getSession();
          console.log("📊 Session after deep link:", { 
            hasSession: !!data.session, 
            userId: data.session?.user?.id,
            error 
          });

          // Supabase injects the reset token into session after link is opened
          if (data.session && data.session.user) {
            console.log("✅ Reset session detected, navigating to forgot screen...");
            // Navigate to the forgot screen which will detect the reset session
            router.replace("/(auth)/forgot-screen");
          } else {
            console.log("❌ No valid session found after deep link");
          }
        } catch (error) {
          console.error("💥 Error processing deep link:", error);
        }
      }
    };

    // Listen for deep link events
    const subscription = Linking.addEventListener("url", handleDeepLink);
    
    return () => {
      subscription.remove();
    };
  }, [router]);
}
