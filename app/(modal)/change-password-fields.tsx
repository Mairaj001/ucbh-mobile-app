import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    ScrollView,

    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import useAuthStore from "../../features/auth/auth";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [passwordReset, setPasswordReset] = useState(false);
  
  const router = useRouter();
  const params = useLocalSearchParams();
  const { t } = useLanguage();
  const { resetPassword, resetPasswordWithToken } = useAuthStore();

  // Check if we should show password fields (coming from OTP verification)
  React.useEffect(() => {
    if (params?.showPasswordFields === 'true' && params?.email) {
      setEmail(params.email as string);
      setShowPasswordFields(true);
      setEmailSent(true);
    }
  }, [params]);

  const handleSendResetEmail = async () => {
    console.log("Sending reset email...");
    if (!email) {
      Alert.alert(t('errors.validation'), t('validation.required'));
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert(t('errors.validation'), t('validation.emailInvalid'));
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);

    try {
      await resetPassword(email);
      setEmailSent(true);
      
      // Navigate to OTP screen
      router.push({
        pathname: "/(auth)/otp-screen",
        params: { 
          email: email,
          mode: 'reset'
        }
      });
    } catch (error: any) {
      Alert.alert(t('errors.generic'), t('errors.network'));
      console.error("Reset password error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      Alert.alert(t('errors.validation'), t('validation.required'));
      return;
    }

    if (newPassword.length < 8) {
      Alert.alert(t('errors.validation'), t('forgotPassword.passwordRequirements'));
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert(t('errors.validation'), t('validation.passwordsNoMatch'));
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);

    try {
      const success = await resetPasswordWithToken(newPassword);
      console.log('success................... PASS TOKENNN', success);
      router.replace("/(tabs)");
      if (success) {
        setPasswordReset(true);
        Alert.alert(
          t('forgotPassword.passwordResetSuccess'),
          t('forgotPassword.passwordResetMessage'),
          [
            {
              text: t('common.done'),
              onPress: () => {
                // Navigate back to sign in
                // router.replace("/(auth)/sign-in");
                console.log('done pressed');
              },
            },
          ]
        );
      } else {
        Alert.alert(t('errors.generic'), t('errors.network'));
      }
    } catch (error: any) {
      Alert.alert(t('errors.generic'), error.message || t('errors.network'));
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  // If password was reset successfully, show success message
  if (passwordReset) {
    return (
      <View style={styles.container}>

        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={64} color="#4CAF50" />
          </View>
          <Text style={styles.successTitle}>{t('forgotPassword.passwordResetSuccess')}</Text>
          <Text style={styles.successText}>
            {t('forgotPassword.passwordResetMessage')}
          </Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => console.log("Continue pressed") }
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>{t('common.continue')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
    
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <ScrollView 
          style={styles.scrollView} 
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header Section with Back Button */}
          <View style={styles.headerSection}>
            <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
              <Ionicons name="arrow-back" size={24} color="#111111" />
            </TouchableOpacity>
            
            <View style={styles.iconContainer}>
              <Ionicons name="key-outline" size={48} color="#FFCB74" />
            </View>
            
            <Text style={styles.titleText}>
              {showPasswordFields ? t('forgotPassword.resetPassword') : t('forgotPassword.title')}
            </Text>
            <Text style={styles.subtitleText}>
              {showPasswordFields 
                ? t('forgotPassword.clickEmailLink')
                : t('forgotPassword.subtitle')
              }
            </Text>
          </View>

          {/* Form Section */}
          <View style={styles.formContainer}>
            {!showPasswordFields ? (
              // Email Input Section
              <>
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>{t('forgotPassword.emailLabel')}</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons 
                      name="mail-outline" 
                      size={20} 
                      color="#737373" 
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={[
                        styles.textInput,
                        !loading ? {} : styles.disabledInput
                      ]}
                      placeholder={t('forgotPassword.emailPlaceholder')}
                      value={email}
                      onChangeText={setEmail}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      autoComplete="email"
                      placeholderTextColor="#A3A3A3"
                      editable={!loading}
                    />
                  </View>
                </View>

                                 {/* Send Reset Email Button */}
                  <TouchableOpacity
                    style={[
                      styles.primaryButton,
                      (!email || loading) && styles.disabledButton,
                    ]}
                    onPress={handleSendResetEmail}
                    disabled={loading || !email}
                    activeOpacity={0.8}
                  >
                    {loading ? (
                      <ActivityIndicator color="#111111" size="small" />
                    ) : (
                      <>
                        <Text style={styles.primaryButtonText}>{t('forgotPassword.sendButton')}</Text>
                        <Ionicons name="send" size={16} color="#111111" style={styles.buttonIcon} />
                      </>
                    )}
                  </TouchableOpacity>
              </>
            ) : (
              // Password Reset Section
              <>
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>{t('forgotPassword.newPasswordLabel')}</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons 
                      name="lock-closed-outline" 
                      size={20} 
                      color="#737373" 
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.textInput}
                      placeholder={t('forgotPassword.newPasswordPlaceholder')}
                      value={newPassword}
                      onChangeText={setNewPassword}
                      secureTextEntry
                      autoCapitalize="none"
                      autoComplete="new-password"
                      placeholderTextColor="#A3A3A3"
                      editable={!loading}
                    />
                  </View>
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>{t('forgotPassword.confirmPasswordLabel')}</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons 
                      name="lock-closed-outline" 
                      size={20} 
                      color="#737373" 
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.textInput}
                      placeholder={t('forgotPassword.confirmPasswordPlaceholder')}
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                      secureTextEntry
                      autoCapitalize="none"
                      autoComplete="new-password"
                      placeholderTextColor="#A3A3A3"
                      editable={!loading}
                    />
                  </View>
                </View>

                {/* Password Requirements */}
                <View style={styles.requirementsContainer}>
                  <Text style={styles.requirementsText}>
                    {t('forgotPassword.passwordRequirements')}
                  </Text>
                </View>

                {/* Reset Password Button */}
                <TouchableOpacity
                  style={[
                    styles.primaryButton,
                    (!newPassword || !confirmPassword || loading) && styles.disabledButton,
                  ]}
                  onPress={handleResetPassword}
                  disabled={loading || !newPassword || !confirmPassword}
                  activeOpacity={0.8}
                >
                  {loading ? (
                    <ActivityIndicator color="#111111" size="small" />
                  ) : (
                    <>
                      <Text style={styles.primaryButtonText}>{t('forgotPassword.resetButton')}</Text>
                      <Ionicons name="key" size={16} color="#111111" style={styles.buttonIcon} />
                    </>
                  )}
                </TouchableOpacity>
              </>
            )}

            {/* Back to Sign In Link */}
            <View style={styles.backToSignInContainer}>
              <TouchableOpacity onPress={handleGoBack} style={styles.backToSignInButton}>
                <Ionicons name="arrow-back-circle-outline" size={20} color="#737373" />
                <Text style={styles.backToSignInText}>{t('forgotPassword.backToSignIn')}</Text>
              </TouchableOpacity>
            </View>

            {/* Help Text */}
            <View style={styles.helpContainer}>
              <Text style={styles.helpText}>
                {t('forgotPassword.helpText')}
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  headerSection: {
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 40,
    paddingHorizontal: 24,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 30,
    left: 24,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 10,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#FFF8E7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    marginTop: 40,
    shadowColor: '#FFCB74',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  titleText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111111',
    marginBottom: 12,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitleText: {
    fontSize: 16,
    color: '#737373',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  formContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    minHeight: SCREEN_HEIGHT * 0.4,
  },
  inputContainer: {
    marginBottom: 32,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(17, 17, 17, 0.1)',
    paddingHorizontal: 18,
    height: 60,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#111111',
    height: '100%',
    fontWeight: '500',
  },
  disabledInput: {
    opacity: 0.6,
    color: '#A3A3A3',
  },
  primaryButton: {
    backgroundColor: '#FFCB74',
    borderRadius: 20,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    shadowColor: '#FFCB74',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
  },
  disabledButton: {
    backgroundColor: '#D4D4D4',
    shadowOpacity: 0,
    elevation: 0,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
    letterSpacing: 0.5,
  },
  buttonIcon: {
    marginLeft: 8,
  },
  waitingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    marginBottom: 32,
  },
  successMessageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    marginBottom: 24,
  },
  successMessageText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
    marginLeft: 8,
  },
  waitingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111111',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  waitingSubtext: {
    fontSize: 14,
    color: '#737373',
    textAlign: 'center',
    lineHeight: 20,
  },
  manualCheckButton: {
    backgroundColor: '#FFCB74',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    marginTop: 20,
  },
  manualCheckButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111111',
    textAlign: 'center',
  },
  debugButton: {
    backgroundColor: '#6B7280',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    marginTop: 12,
  },
  debugButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  simulateButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    marginTop: 12,
  },
  simulateButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  infoContainer: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#92400E',
    textAlign: 'center',
    lineHeight: 20,
  },
  requirementsContainer: {
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  requirementsText: {
    fontSize: 14,
    color: '#737373',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  successIcon: {
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 16,
    textAlign: 'center',
  },
  successText: {
    fontSize: 16,
    color: '#737373',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  backToSignInContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  backToSignInButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  backToSignInText: {
    fontSize: 16,
    color: '#737373',
    fontWeight: '500',
    marginLeft: 8,
  },
  helpContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  helpText: {
    fontSize: 14,
    color: '#A3A3A3',
    textAlign: 'center',
    lineHeight: 20,
  },
});