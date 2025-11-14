import React from "react";
import { StyleSheet, View } from "react-native";

export const DashboardSkeleton = () => (
  <View style={styles.container}>
    {/* Hero Section Skeleton */}
    <View style={styles.heroSection}>
      <View style={styles.avatarSkeleton} />
      <View style={{ flex: 1 }}>
        <View style={styles.textSkeleton} />
        <View style={[styles.textSkeleton, { width: 80, marginTop: 6 }]} />
      </View>
      <View style={styles.iconSkeleton} />
    </View>
    {/* Summary Cards Skeleton */}
    <View style={styles.summaryRow}>
      {[1, 2, 3].map((_, i) => (
        <View key={i} style={styles.summaryCard}>
          <View style={styles.iconSkeleton} />
          <View style={[styles.textSkeleton, { width: 32, height: 18, marginTop: 8 }]} />
          <View style={[styles.textSkeleton, { width: 40, height: 12, marginTop: 4 }]} />
        </View>
      ))}
    </View>
    {/* Chart Skeletons */}
    <View style={styles.chartSkeleton} />
    <View style={styles.chartSkeleton} />
    {/* Section Skeletons */}
    <View style={styles.sectionSkeleton} />
    <View style={styles.sectionSkeleton} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 18,
    paddingBottom: 32,
    marginTop:30,
  },
  heroSection: {
    // marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  avatarSkeleton: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    marginRight: 14,
  },
  textSkeleton: {
    height: 16,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    marginBottom: 4,
    width: 120,
  },
  iconSkeleton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    marginLeft: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 18,
    alignItems: 'center',
    marginHorizontal: 4,
    paddingVertical: 18,
    backgroundColor: '#F3F4F6',
  },
  chartSkeleton: {
    height: 180,
    backgroundColor: '#E5E7EB',
    borderRadius: 16,
    marginBottom: 24,
    width: '100%',
    alignSelf: 'center',
  },
  sectionSkeleton: {
    height: 60,
    backgroundColor: '#E5E7EB',
    borderRadius: 14,
    marginBottom: 18,
    width: '100%',
    alignSelf: 'center',
  },
});
