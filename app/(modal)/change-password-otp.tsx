
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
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
} from 'react-native';
import useAuthStore from '../../features/auth/auth';

const OTP_LENGTH = 6;
const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function OTPScreen() {
  const { t } = useLanguage();
  const router = useRouter();
  const { email, userId, mode } = useLocalSearchParams();
  const { verifyOTP, resendOTP, verifyResetOTP, resendResetOTP, loading, error } = useAuthStore();
  
  // Determine if this is password reset mode
  const isResetMode = mode === 'reset';
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  
  const inputRefs = useRef<TextInput[]>([]);

  // Timer countdown
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  // Handle OTP input
  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace
  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Verify OTP
  const handleVerifyOTP = async () => {
    const otpString = otp.join('');
    if (otpString.length !== OTP_LENGTH) {
      Alert.alert(t('errors.validation'), t('validation.otpIncomplete'));
      return;
    }

    setIsVerifying(true);
    try {
      let success = false;
      
      if (isResetMode) {
        // Password reset mode
        success = await verifyResetOTP(otpString, email as string);
        console.log('success...................', success);
        if (success) {
          // Navigate back to forgot password screen with password fields
          console.log('Navigating to forgot screen with params:', { email, showPasswordFields: 'true' });
          // Navigate directly to forgot screen with params
          router.replace({
            pathname: "/(modal)/change-password-fields" ,
            params: { 
              email: email,
              showPasswordFields: 'true'
            }
          });
        } else {
          // Show error message if verification failed
          Alert.alert(
            t('errors.validation'),
            t('auth.invalidOTP') || 'Invalid verification code. Please try again.',
            [
              {
                text: t('common.ok'),
                onPress: () => {
                  // Clear OTP input for retry
                  setOtp(['', '', '', '', '', '']);
                  // Focus on first input
                  inputRefs.current[0]?.focus();
                },
              },
            ]
          );
        }
      } else {
        // Signup mode
        success = await verifyOTP(otpString, email as string);
        if (success) {
          Alert.alert(
            t('auth.verificationSuccess'),
            t('auth.accountVerified'),
            [
              {
                text: t('common.continue'),
                onPress: () => router.replace('/(auth)/sign-in'),
              },
            ]
          );
        } else {
          // Show error message if verification failed
          Alert.alert(
            t('errors.validation'),
            t('auth.invalidOTP') || 'Invalid verification code. Please try again.',
            [
              {
                text: t('common.ok'),
                onPress: () => {
                  // Clear OTP input for retry
                  setOtp(['', '', '', '', '', '']);
                  // Focus on first input
                  inputRefs.current[0]?.focus();
                },
              },
            ]
          );
        }
      }
    } catch (error: any) {
      console.error('OTP verification error:', error);
      // Show error message
      Alert.alert(
        t('errors.generic'),
        error.message || t('errors.network'),
        [
          {
            text: t('common.ok'),
            onPress: () => {
              // Clear OTP input for retry
              setOtp(['', '', '', '', '', '']);
              // Focus on first input
              inputRefs.current[0]?.focus();
            },
          },
        ]
      );
    } finally {
      setIsVerifying(false);
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    if (!canResend) return;

    try {
      if (isResetMode) {
        await resendResetOTP(email as string);
      } else {
        await resendOTP(email as string);
      }
      setTimer(30);
      setCanResend(false);
      setOtp(['', '', '', '', '', '']);
      Alert.alert(t('auth.otpResent'), t('auth.checkEmail'));
    } catch (error) {
      console.error('Resend OTP error:', error);
    }
  };

  // Format timer
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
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
              <Ionicons name="shield-checkmark-outline" size={48} color="#FFCB74" />
            </View>
            
            <Text style={styles.titleText}>
              {isResetMode ? t('forgotPassword.verifyOTP') : t('auth.verifyOTP')}
            </Text>
            <Text style={styles.subtitleText}>
              {isResetMode 
                ? t('forgotPassword.otpSentForReset') 
                : `${t('auth.otpSentTo')} ${email}`
              }
            </Text>
          </View>

          {/* Form Section */}
          <View style={styles.formContainer}>
            {/* OTP Input */}
            <View style={styles.otpContainer}>
              <Text style={styles.otpLabel}>{t('auth.enterOTP')}</Text>
              <View style={styles.otpInputs}>
                {otp.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(ref) => {
                      if (ref) inputRefs.current[index] = ref;
                    }}
                    style={[
                      styles.otpInput,
                      digit ? styles.otpInputFilled : {},
                      index === otp.findIndex(d => !d) && styles.otpInputActive
                    ]}
                    value={digit}
                    onChangeText={(value) => handleOtpChange(value, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    keyboardType="numeric"
                    maxLength={1}
                    autoFocus={index === 0}
                    selectTextOnFocus
                    textAlign="center"
                    placeholder="0"
                    placeholderTextColor="#A3A3A3"
                  />
                ))}
              </View>
            </View>

            {/* Timer and Resend */}
            <View style={styles.timerContainer}>
              {!canResend ? (
                <View style={styles.timerWrapper}>
                  <Ionicons name="time-outline" size={16} color="#737373" />
                  <Text style={styles.timerText}>
                    {t('auth.resendIn')} {formatTimer(timer)}
                  </Text>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.resendButton}
                  onPress={handleResendOTP}
                  disabled={loading}
                >
                  <Ionicons name="refresh-outline" size={16} color="#FFCB74" />
                  <Text style={styles.resendText}>{t('auth.resendOTP')}</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Error Message */}
            {error && (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle-outline" size={16} color="#FF6B6B" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            {/* Verify Button */}
            <TouchableOpacity
              style={[
                styles.verifyButton,
                otp.join('').length !== OTP_LENGTH && styles.disabledButton
              ]}
              onPress={handleVerifyOTP}
              disabled={otp.join('').length !== OTP_LENGTH || isVerifying || loading}
              activeOpacity={0.8}
            >
              {isVerifying ? (
                <ActivityIndicator color="#111111" size="small" />
              ) : (
                <>
                  <Text style={styles.verifyButtonText}>
                    {t('auth.verifyOTP')}
                  </Text>
                  <Ionicons name="checkmark-circle" size={18} color="#111111" style={styles.buttonIcon} />
                </>
              )}
            </TouchableOpacity>

            {/* Back to Sign Up Link */}
            <View style={styles.backToSignUpContainer}>
              <TouchableOpacity onPress={handleGoBack} style={styles.backToSignUpButton}>
                <Ionicons name="arrow-back-circle-outline" size={20} color="#737373" />
                <Text style={styles.backToSignUpText}>
                  {t('common.back')} {t('auth.toSignUp')}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Help Text */}
            <View style={styles.helpContainer}>
              <Text style={styles.helpText}>
                Didn't receive the code? Check your spam folder or try resending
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
  otpContainer: {
    marginBottom: 40,
    alignItems: 'center',
  },
  otpLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 24,
    textAlign: 'center',
  },
  otpInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    gap: 12,
  },
  otpInput: {
    width: 50,
    height: 60,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderRadius: 16,
    fontSize: 24,
    fontWeight: '700',
    color: '#111111',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  otpInputFilled: {
    borderColor: '#FFCB74',
    backgroundColor: '#FFFBF0',
  },
  otpInputActive: {
    borderColor: '#FFCB74',
    shadowColor: '#FFCB74',
    shadowOpacity: 0.3,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  timerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  timerText: {
    fontSize: 14,
    color: '#737373',
    fontWeight: '500',
    marginLeft: 8,
  },
  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFCB74',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  resendText: {
    fontSize: 14,
    color: '#FFCB74',
    fontWeight: '600',
    marginLeft: 8,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#FFE0E0',
  },
  errorText: {
    fontSize: 14,
    color: '#FF6B6B',
    marginLeft: 8,
    flex: 1,
  },
  verifyButton: {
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
  verifyButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
    letterSpacing: 0.5,
  },
  buttonIcon: {
    marginLeft: 8,
  },
  backToSignUpContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  backToSignUpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  backToSignUpText: {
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