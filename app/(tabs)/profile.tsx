import { LanguageToggle } from "@/components/language/LanguageToggle";
import useAuthStore from "@/features/auth/auth";
import { Feather } from "@expo/vector-icons";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as Haptics from 'expo-haptics';
import { useRouter } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useProfileData } from "../../hooks/useProfileData";
const actions = [
  {
    icon: "person-outline",
    labelKey: "profile.actions.verification",
    right: <Ionicons name="checkmark-done" size={18} color="#22C55E" />,
  },
  {
    icon: "lock-closed-outline",
    labelKey: "profile.actions.changePassword",
  },
  {
    icon: "share-social-outline",
    labelKey: "profile.actions.referFriends",
  },
];

export default function ProfileScreen() {
  const { t } = useTranslation();
  const { profile, refresh, loading, user} = useProfileData();
  const { logout } = useAuthStore();
  const router = useRouter();
  const [loader, setLoading] = React.useState(false);
  const { resetPassword } = useAuthStore();
  
  const handleSendResetEmail = async () => {
      console.log("Sending reset email...");
      if (!user?.email) {
        Alert.alert(t('errors.validation'), t('validation.required'));
        return;
      }
  
      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(user?.email)) {
        Alert.alert(t('errors.validation'), t('validation.emailInvalid'));
        return;
      }
  
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setLoading(true);
  
      try {
        await resetPassword(user?.email);
        
        
        // Navigate to OTP screen
       router.push({ pathname: "/(modal)/change-password-otp", params: { email: user?.email ||"test@test.com", userId: user?.id, mode: "reset" }});
      } catch (error: any) {
        Alert.alert(t('errors.generic'), t('errors.network'));
        console.error("Reset password error:", error);
      } finally {
        setLoading(false);
      }
    };

  // console.log("Profile data:", user);
  return (
    <>
      {loader && (
        <View style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.3)',
          zIndex: 9999,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      )}
      {/* Main content */}
      <ScrollView
        style={{ flex: 1, backgroundColor: "#F6F7FB" }}
        contentContainerStyle={{ flexGrow: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refresh}
            tintColor="#22223B"
            colors={["#22223B"]}
          />
        }
      >
        <View style={styles.topRow}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => {
              router.back();
            }}
          >
            <Feather name="arrow-left" size={22} color="#22223B" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() =>
              Alert.alert(
                t("profile.logout"),
                t("profile.logoutConfirm"),
                [
                  { text: t("profile.cancel"), style: "cancel" },
                  {
                    text: t("profile.logout"),
                    style: "destructive",
                    onPress: async () => {
                      /* handle logout */
                      await logout();
                    },
                  },
                ]
              )
            }
          >
            <Feather name="log-out" size={22} color="#22223B" />
          </TouchableOpacity>
        </View>
        <View style={styles.header}>
          <View style={styles.avatarWrapper}>
            <Image
              source={require("../../assets/images/avatar.jpeg")}
              style={styles.avatar}
            />
          </View>
          <Text style={styles.name}>{profile?.full_name || t("profile.fullName")}</Text>
           <Text style={styles.username}>{user?.email || t("profile.fullName")}</Text>
        </View>
        <View style={styles.card}>
          {/* Language Toggle Row */}
          <View style={[styles.actionRow, { borderBottomWidth: actions.length > 0 ? 1 : 0 }]}> 
            <View style={styles.actionIconWrap}>
              <Ionicons name="language-outline" size={20} color="#64748B" />
            </View>
            <Text style={styles.actionLabel}>{t("settings.language")}</Text>
            <View style={{ flex: 1 }} />
            <LanguageToggle size="medium" />
          </View>
          {/* Other actions */}
          {actions.map((action, idx) => {
            // Special handler for Change Password
            if (action.labelKey === "profile.actions.changePassword") {
              return (
                <TouchableOpacity
                  key={action.labelKey}
                  style={[
                    styles.actionRow,
                    idx === actions.length - 1 && { borderBottomWidth: 0 },
                  ]}
                  activeOpacity={0.7}
                  onPress={() => {
                    Alert.alert(
                      t("auth.resetPassword"),
                      t("auth.otpSentMessage"),
                      [
                        { text: t("profile.cancel"), style: "cancel" },
                        {
                          text: t("common.continue"),
                          onPress:  async () => {
                            handleSendResetEmail();
                          },
                        },
                      ]
                    );
                  }}
                >
                  <View style={styles.actionIconWrap}>
                    <Ionicons name={action.icon as any} size={20} color="#64748B" />
                  </View>
                  <Text style={styles.actionLabel}>{t(action.labelKey)}</Text>
                  <View style={{ flex: 1 }} />
                  <Feather name="chevron-right" size={20} color="#CBD5E1" />
                </TouchableOpacity>
              );
            }
            // Default action
            return (
              <TouchableOpacity
                key={action.labelKey}
                style={[
                  styles.actionRow,
                  idx === actions.length - 1 && { borderBottomWidth: 0 },
                ]}
                activeOpacity={0.7}
              >
                <View style={styles.actionIconWrap}>
                  <Ionicons name={action.icon as any} size={20} color="#64748B" />
                </View>
                <Text style={styles.actionLabel}>{t(action.labelKey)}</Text>
                <View style={{ flex: 1 }} />
                {action.right ? (
                  action.right
                ) : (
                  <Feather name="chevron-right" size={20} color="#CBD5E1" />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 40,
    marginHorizontal: 18,
    marginBottom: 0,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#64748B",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  header: {
    alignItems: "center",
    marginTop: 36,
    marginBottom: 18,
  },
  avatarWrapper: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor: "#fff",
    shadowColor: "#64748B",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 20,
    resizeMode: "cover",
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#22223B",
    marginBottom: 2,
  },
  username: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 12,
  },
  editBtn: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 7,
    shadowColor: "#64748B",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  editBtnText: {
    color: "#22223B",
    fontWeight: "600",
    fontSize: 15,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    // marginHorizontal: 18,
    paddingVertical: 6,
    shadowColor: "#64748B",
    shadowOpacity: 0.1,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    width: "100%",
    height: "100%",
    marginTop: 8,
    marginBottom: 32,
    // flex: 1,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    backgroundColor: "transparent",
  },
  actionIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  actionLabel: {
    fontSize: 15,
    color: "#22223B",
    fontWeight: "500",
  },
});
