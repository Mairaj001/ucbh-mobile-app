import { Database } from '@/types/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Please check your .env.local file.'
  );
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
  realtime: {
    // Enable realtime for live data synchronization
    params: {
      eventsPerSecond: 10,
    },
  },
  global: {
    headers: {
      'X-Client-Info': 'supabase-js-react-native',
    },
  },
});

export default supabase;

// Auth related functions
export const signUp = async (
	email: string,
	password: string,
	username: string,
) => {
	try {
		const { data, error } = await supabase.auth.signUp({
			email,
			password,
			options: {
				data: {
					username,
					full_name: username,
				},
			},
		});

		if (error) {
			return { data, error };
		}

		// If user was created successfully, ensure profile exists
		if (data.user && !data.session) {
			// Email confirmation required - profile will be created after email verification
			console.log("User created, email confirmation required");
		} else if (data.user && data.session) {
			// Auto-login case - ensure profile exists
			try {
				const { error: profileError } = await createUserProfile(data.user.id, username);
				if (profileError) {
					console.warn("Failed to create profile during signup:", profileError.message);
				}
			} catch (profileError) {
				console.warn("Profile creation error during signup:", profileError);
			}
		}

		return { data, error };
	} catch (error) {
		console.error("SignUp error:", error);
		return { data: null, error: error as any };
	}
};

// Create user profile
export const createUserProfile = async (userId: string, username: string) => {
	try {
		const { data, error } = await supabase
			.from('profiles')
			.insert({
				id: userId,
				full_name: username,
				language_preference: 'EN'
			})
			.single();

		return { data, error };
	} catch (error) {
		console.error("Create profile error:", error);
		return { data: null, error: error as any };
	}
};

export const signIn = async (email: string, password: string) => {
	const { data, error } = await supabase.auth.signInWithPassword({
		email,
		password,
	});
	return { data, error };
};

export const signOut = async () => {
	const { error } = await supabase.auth.signOut();
	return { error };
};

export const getCurrentUser = async () => {
	const { data, error } = await supabase.auth.getUser();
	return { user: data.user, error };
};

export const updateUserProfile = async (
	userId: string,
	updates: { full_name?: string; avatar_url?: string },
) => {
	const { data, error } = await supabase
		.from("profiles")
		.update(updates)
		.eq("id", userId)
		.select();
	return { data, error };
};

export const updateUserPassword = async (currentPassword: string, newPassword: string) => {
	const { data, error } = await supabase.auth.updateUser({
		password: newPassword
	});
	return { data, error };
};

export const resetPassword = async (email: string) => {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email);
  return { data, error };
};

// Check if user has a valid password reset session
export const checkPasswordResetSession = async () => {
  const { data: { session }, error } = await supabase.auth.getSession();
  return { session, error };
};

// Update password for user with reset token
export const updatePasswordWithResetToken = async (newPassword: string) => {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword
  });
  return { data, error };
};

// Career interest persistence
export const setCareerInterest = async (careerId: number, interested: boolean) => {
  // Prefer RPC helper for upsert (defined in migration)
  const { error } = await supabase.rpc('set_career_interest', {
    p_career_id: careerId,
    p_interested: interested,
  });
  return { error };
};

export const getInterestedCareerIds = async (): Promise<{ ids: number[]; error: any }> => {
  const { data, error } = await supabase
    .from('user_career_interests')
    .select('career_id')
    .eq('interested', true);
  return { ids: (data || []).map((r: any) => r.career_id as number), error };
};