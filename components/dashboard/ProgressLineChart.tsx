import React, { useEffect, useRef } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { LineChart } from "react-native-chart-kit";

interface ProgressLineChartProps {
  data: number[];
  labels?: string[];
}

const Animated = require('react-native').Animated;

function arraysEqual(a: number[], b: number[]) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

export const ProgressLineChart: React.FC<ProgressLineChartProps> = ({ data, labels }) => {
  const screenWidth = Math.round(Dimensions.get("window").width * 0.9);
  const animated = useRef(new Animated.Value(0)).current;
  const prevData = useRef<number[]>(data);
  const [displayData, setDisplayData] = React.useState<number[]>(data);

  useEffect(() => {
    if (!arraysEqual(prevData.current, data)) {
      animated.setValue(0);
      Animated.timing(animated, {
        toValue: 1,
        duration: 900,
        useNativeDriver: false,
      }).start();
      const id = animated.addListener(({ value }: { value: number }) => {
        setDisplayData(data.map((val) => Math.round(val * value)));
      });
      prevData.current = data;
      return () => animated.removeListener(id);
    } else {
      setDisplayData(data);
    }
  }, [data]);

  // Animated numbers above each point
  const renderDotContent = ({ x, y, index }: { x: number; y: number; index: number }) => (
    <Text
      key={index}
      style={{
        position: 'absolute',
        left: x - 10,
        top: y - 28,
        fontSize: 13,
        fontWeight: 'bold',
        color: '#3B82F6',
        backgroundColor: 'rgba(255,255,255,0.8)',
        borderRadius: 6,
        paddingHorizontal: 3,
      }}
    >
      {displayData[index]}
    </Text>
  );

  return (
    <View style={styles.container}>
      <LineChart
        data={{
          labels: labels || data.map((_, i) => `Q${i + 1}`),
          datasets: [
            {
              data: displayData,
              color: () => "#3B82F6",
              strokeWidth: 2,
            },
          ],
        }}
        width={screenWidth}
        height={180}
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#EEF4FF",
          backgroundGradientTo: "#EEF4FF",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
          propsForDots: {
            r: "4",
            strokeWidth: "2",
            stroke: "#3B82F6",
          },
        }}
        bezier
        style={{ borderRadius: 16, alignSelf: 'center', marginLeft: 0, marginRight: 0 }}
        withInnerLines={false}
        withOuterLines={false}
        withVerticalLabels={true}
        withHorizontalLabels={true}
        decorator={() => (
          <View style={{ position: 'absolute', left: 0, top: 0, width: screenWidth, height: 180 }}>
            {displayData.map((_, i) => {
              // ChartKit's internal logic for dot positions is not exposed, so this is a best-effort overlay
              // For more precise placement, a custom chart lib would be needed
              return null;
            })}
          </View>
        )}
        getDotProps={(value, index) => ({
          onLayout: (e: any) => {
            // Not used, but required for decorator
          },
        })}
      />
      {/* Overlay animated numbers above each dot (approximate) */}
      <View style={{ position: 'absolute', left: 0, top: 0, width: screenWidth, height: 180, pointerEvents: 'none' }} pointerEvents="none">
        {displayData.map((val, i) => (
          <Text
            key={i}
            style={{
              position: 'absolute',
              left: 30 + (screenWidth - 60) * (i / Math.max(1, displayData.length - 1)) - 10,
              top: 60 + 60 * (1 - (val / Math.max(...data, 1))) - 28,
              fontSize: 13,
              fontWeight: 'bold',
              color: '#3B82F6',
              backgroundColor: 'rgba(255,255,255,0.8)',
              borderRadius: 6,
              paddingHorizontal: 3,
            }}
          >
            {val}
          </Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 8,
    marginBottom: 24,
    alignSelf: 'center',
    width: '100%',
    shadowColor: '#64748B',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
});
