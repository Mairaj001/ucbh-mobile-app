import { create } from "zustand";
import supabase, {
	getCurrentUser,
	signIn,
	signOut,
	signUp,
	updateUserPassword,
	updateUserProfile
} from "../../services/supabase";

import { AuthState } from "../../types";

interface AuthStore extends AuthState {
	// Auth actions
	initialize: () => Promise<void>;
	register: (
		email: string,
		password: string,
		username: string,
	) => Promise<void>;
	login: (email: string, password: string) => Promise<void>;
	logout: () => Promise<void>;
	updateProfile: (updates: {
		username?: string;
		avatar_url?: string;
	}) => Promise<void>;
	updatePassword: (currentPassword: string, newPassword: string) => Promise<void>;
	// OTP actions
	verifyOTP: (otp: string, email: string) => Promise<boolean>;
	resendOTP: (email: string) => Promise<void>;
	// Password reset actions
	resetPassword: (email: string) => Promise<void>;
	verifyResetOTP: (otp: string, email: string) => Promise<boolean>;
	resendResetOTP: (email: string) => Promise<void>;
	resetPasswordWithToken: (newPassword: string) => Promise<boolean>;
	checkPasswordResetSession: () => Promise<{ hasResetSession: boolean; error: string | null }>;
	// Internal state
	isPasswordResetMode: boolean;
}

const useAuthStore = create<AuthStore>((set, get) => ({
	user: null,
	session: null,
	loading: true,
	error: null,
	isPasswordResetMode: false,

	initialize: async () => {
		set({ loading: true, error: null });
		try {
			// Get the current session
			const { data: sessionData } = await supabase.auth.getSession();

			// Check if we're in password reset mode
			const { isPasswordResetMode } = get();
			if (isPasswordResetMode) {
				console.log('In password reset mode, skipping user session setting');
				set({ loading: false });
				return;
			}

			if (sessionData?.session) {
				try {
					const { user, error } = await getCurrentUser();

					if (error) {
						console.warn("Error getting current user:", error.message);
						
						// If it's a JWT profile issue, try to create the profile
						if (error.message.includes("user from sub claim in JWT does not exist")) {
							console.log("Attempting to create missing user profile...");
							
							// Get user from session
							const sessionUser = sessionData.session.user;
							if (sessionUser) {
								// Try to create profile in profiles table
								const { error: profileError } = await supabase
									.from('profiles')
									.insert({
										id: sessionUser.id,
										full_name: sessionUser.user_metadata?.username || '',
										language_preference: 'EN'
									})
									.single();

								if (profileError) {
									console.warn("Failed to create profile:", profileError.message);
									// Clear the invalid session
									await supabase.auth.signOut();
									set({ user: null, session: null, error: "Profile creation failed" });
									return;
								}

								// Profile created successfully, now get user again
								const { user: newUser, error: newError } = await getCurrentUser();
								if (newError) {
									console.warn("Still can't get user after profile creation:", newError.message);
									await supabase.auth.signOut();
									set({ user: null, session: null, error: "User retrieval failed" });
									return;
								}

								if (newUser) {
									set({
										user: {
											id: newUser.id,
											email: newUser.email || "",
											username: newUser.user_metadata?.username || "",
											avatar_url: newUser.user_metadata?.avatar_url,
										},
										session: sessionData.session,
										error: null
									});
									return;
								}
							}
						}
						
						// If we get here, there's a real error
						set({ error: error.message });
						return;
					}

					if (user) {
						set({
							user: {
								id: user.id,
								email: user.email || "",
								username: user.user_metadata?.username || "",
								avatar_url: user.user_metadata?.avatar_url,
							},
							session: sessionData.session,
						});
					}
				} catch (userError: any) {
					console.error("Error in user retrieval:", userError);
					// Clear invalid session
					await supabase.auth.signOut();
					set({ user: null, session: null, error: "User session invalid" });
				}
			}
		} catch (error: any) {
			console.error("Auth initialization error:", error);
			set({ error: error.message });
		} finally {
			set({ loading: false });
		}

		// Set up auth state change listener
		supabase.auth.onAuthStateChange(async (event, session) => {
			console.log("Auth state change:", event, session?.user?.id);
			
			// Check if we're in password reset mode
			const { isPasswordResetMode } = get();
			if (isPasswordResetMode) {
				console.log('In password reset mode, ignoring auth state change');
				return;
			}
			
			if (event === "SIGNED_IN" && session) {
				try {
					const { user } = await getCurrentUser();
					if (user) {
						set({
							user: {
								id: user.id,
								email: user.email || "",
								username: user.user_metadata?.username || "",
								avatar_url: user.user_metadata?.avatar_url,
							},
							session,
							error: null
						});
					}
				} catch (error: any) {
					console.error("Error in auth state change:", error);
					set({ error: error.message });
				}
			} else if (event === "SIGNED_OUT") {
				set({ user: null, session: null, error: null });
			}
		});
	},

	register: async (email, password, username) => {
		set({ loading: true, error: null });
		try {
			const { data, error } = await signUp(email, password, username);
            console.log("SignUp Data:", data);
			console.log("SignUp Error:", error);
			if (error) {
				throw error;
			}

			// Check if email confirmation is required
			if (data?.user && !data?.session) {
				// Email confirmation required - redirect to OTP screen
				console.log("Email confirmation required");
				return;
			}

			// Auto-login if session is provided
			if (data?.user && data?.session) {
				set({
					user: {
						id: data.user.id,
						email: data.user.email || "",
						username,
						avatar_url: data.user.user_metadata?.avatar_url,
					},
					session: data.session,
				});
			}
		} catch (error: any) {
			set({ error: error.message });
		} finally {
			set({ loading: false });
		}
	},

	login: async (email, password) => {
		set({ loading: true, error: null });
		try {
			const { data, error } = await signIn(email, password);

			if (error) {
				throw error;
			}

			if (data?.user) {
				set({
					user: {
						id: data.user.id,
						email: data.user.email || "",
						username: data.user.user_metadata?.username || "",
						avatar_url: data.user.user_metadata?.avatar_url,
					},
					session: data.session,
				});
			}
		} catch (error: any) {
			set({ error: error.message });
		} finally {
			set({ loading: false });
		}
	},

	logout: async () => {
		set({ loading: true, error: null });
		try {
			const { error } = await signOut();

			if (error) {
				throw error;
			}

			set({ user: null, session: null });
		} catch (error: any) {
			set({ error: error.message });
		} finally {
			set({ loading: false });
		}
	},

	updateProfile: async (updates) => {
		const { user } = get();
		if (!user) return;

		set({ loading: true, error: null });
		try {
			const { data, error } = await updateUserProfile(user.id, updates);

			if (error) {
				throw error;
			}

			if (data && data[0]) {
				set({
					user: {
						...user,
						...updates,
					},
				});
			}
		} catch (error: any) {
			set({ error: error.message });
		} finally {
			set({ loading: false });
		}
	},

	updatePassword: async (currentPassword: string, newPassword: string) => {
		set({ loading: true, error: null });
		try {
			const { data, error } = await updateUserPassword(currentPassword, newPassword);

			if (error) {
				throw error;
			}

			// Password updated successfully
			console.log('Password updated successfully');
		} catch (error: any) {
			set({ error: error.message });
			throw error; // Re-throw to handle in component
		} finally {
			set({ loading: false });
		}
	},

	// OTP Verification
	verifyOTP: async (otp: string, email: string) => {
		set({ loading: true, error: null });
		try {
			// Verify the OTP using Supabase
			const { data, error } = await supabase.auth.verifyOtp({
				email,
				token: otp,
				type: 'signup'
			});

			if (error) {
				set({ error: error.message });
				return false;
			}

			if (data?.user && data?.session) {
				set({
					user: {
						id: data.user.id,
						email: data.user.email || "",
						username: data.user.user_metadata?.username || "",
						avatar_url: data.user.user_metadata?.avatar_url,
					},
					session: data.session,
					error: null
				});
				return true;
			}

			return false;
		} catch (error: any) {
			set({ error: error.message });
			return false;
		} finally {
			set({ loading: false });
		}
	},

	// Resend OTP
	resendOTP: async (email: string) => {
		set({ loading: true, error: null });
		try {
			const { error } = await supabase.auth.resend({
				type: 'signup',
				email
			});

			if (error) {
				set({ error: error.message });
				throw error;
			}

			set({ error: null });
		} catch (error: any) {
			set({ error: error.message });
			throw error;
		} finally {
			set({ loading: false });
		}
	},

	// Send password reset email with OTP
	resetPassword: async (email: string) => {
		set({ loading: true, error: null });
	  
		try {
		  const { error } = await supabase.auth.resetPasswordForEmail(email, {
			redirectTo: 'ucbh://reset-password',
		  });
	  
		  if (error) {
			set({ error: error.message });
			throw error;
		  }
	  
		  set({ error: null });
		} catch (error: any) {
		  set({ error: error.message });
		  throw error;
		} finally {
		  set({ loading: false });
		}
	  },

	// Verify OTP for password reset
	verifyResetOTP: async (otp: string, email: string) => {
		// set({ loading: true, error: null });
		try {
			// Set password reset mode to prevent user session setting
			set({ isPasswordResetMode: true });
			
			// Verify the OTP for password reset
			const { data, error } = await supabase.auth.verifyOtp({
				email,
				token: otp,
				type: 'magiclink' as any
			});

			if (error) {
				set({ error: error.message, isPasswordResetMode: false });
				return false;
			}

			// If verification successful, we have a recovery session
			if (data?.user) {
				// Don't set the user session to avoid redirecting to home screen
				// Just clear any errors and return success
				console.log('data...................', data);
				set({ error: null, isPasswordResetMode: true });
				return true;
			}

			set({ isPasswordResetMode: false });
			return false;
		} catch (error: any) {
			set({ error: error.message, isPasswordResetMode: false });
			return false;
		} finally {
			// set({ loading: false });
		}
	},

	// Resend OTP for password reset
	resendResetOTP: async (email: string) => {
		set({ loading: true, error: null });
		try {
			const { error } = await supabase.auth.resend({
				type: 'magiclink' as any,
				email
			});

			if (error) {
				set({ error: error.message });
				throw error;
			}

			set({ error: null });
		} catch (error: any) {
			set({ error: error.message });
			throw error;
		} finally {
			set({ loading: false });
		}
	},

	// Password Reset with Token
	resetPasswordWithToken: async (newPassword: string) => {
		// set({ loading: true, error: null });
		try {
			set({ isPasswordResetMode: true });
			const { data, error } = await supabase.auth.updateUser({
				password: newPassword
			});

			if (error) {
				set({ error: error.message });
				return false;
			}

			if (data?.user) {
				// Reset password reset mode and set user session
				set({ 
					error: null, 
					isPasswordResetMode: true,
					// user: {
					// 	id: data.user.id,
					// 	email: data.user.email || "",
					// 	username: data.user.user_metadata?.username || "",
					// 	avatar_url: data.user.user_metadata?.avatar_url,
					// }
				});
				return true;
			}
            set({ isPasswordResetMode: false });
			return false;
		} catch (error: any) {
			set({ error: error.message, isPasswordResetMode: false });
			return false;
		} finally {
			set({ loading: false, isPasswordResetMode: false });
		}
	},

	// Check if user has a valid password reset session
	checkPasswordResetSession: async () => {
		try {
			const { data: { session }, error } = await supabase.auth.getSession();
			
			if (error) {
				console.log("Session check error:", error.message);
				return { hasResetSession: false, error: error.message };
			}
			
			// Check if this is a recovery session (password reset)
			if (session && session.user) {
				// A recovery session typically has these characteristics:
				// 1. Provider is 'email'
				// 2. Email is not confirmed (email_confirmed_at is null)
				// 3. This indicates a password reset flow
				const isRecoverySession = session.user.app_metadata?.provider === "email" 
					&& session.user.email_confirmed_at == null;
				
				console.log("Session found:", !!session, "User ID:", session.user.id);
				console.log("Is recovery session:", isRecoverySession);
				console.log("Provider:", session.user.app_metadata?.provider);
				console.log("Email confirmed at:", session.user.email_confirmed_at);
				
				return { hasResetSession: isRecoverySession, error: null };
			}
			
			console.log("No session found");
			return { hasResetSession: false, error: null };
		} catch (error: any) {
			console.log("Exception in session check:", error.message);
			return { hasResetSession: false, error: error.message };
		}
	},
}));

export default useAuthStore;
