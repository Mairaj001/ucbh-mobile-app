import React, { useEffect, useRef } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { PieChart } from "react-native-chart-kit";

interface ProgressPieChartProps {
  data: { name: string; value: number; color: string }[];
  animate?: boolean;
  animationDuration?: number;
  animationDelay?: number;
}

const Animated = require('react-native').Animated;

function arraysEqual(a: number[], b: number[]) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

export const ProgressPieChart: React.FC<ProgressPieChartProps> = ({ data, animate = true, animationDuration = 1800, animationDelay = 0 }) => {
  const screenWidth = Math.round(Dimensions.get("window").width * 0.9);
  const animated = useRef(new Animated.Value(0)).current;
  const prevData = useRef<number[]>(data.map(d => d.value));
  const [displayData, setDisplayData] = React.useState<number[]>(data.map(d => d.value));
  const [isAnimating, setIsAnimating] = React.useState(false);
  const percentAnimated = useRef(new Animated.Value(0)).current;
  const [percent, setPercent] = React.useState(0);

  // Track previous animate prop to detect transitions
  const prevAnimate = useRef(animate);
  useEffect(() => {
    const newVals = data.map(d => d.value);
    const total = newVals.reduce((sum, v) => sum + v, 0);
    const answered = newVals[0] || 0;
    const targetPercent = total > 0 ? Math.round((answered / total) * 100) : 0;
    const shouldAnimate = (animate && !prevAnimate.current) || (!arraysEqual(prevData.current, newVals) && animate);
    prevAnimate.current = animate;
    if (shouldAnimate) {
      setIsAnimating(true);
      animated.setValue(0);
      percentAnimated.setValue(0);
      const timeout = setTimeout(() => {
        Animated.parallel([
          Animated.timing(animated, {
            toValue: 1,
            duration: animationDuration,
            useNativeDriver: false,
          }),
          Animated.timing(percentAnimated, {
            toValue: targetPercent,
            duration: animationDuration,
            useNativeDriver: false,
          })
        ]).start(({ finished }: { finished: boolean }) => {
          if (finished) setIsAnimating(false);
        });
      }, animationDelay);
      const id = animated.addListener(({ value }: { value: number }) => {
        setDisplayData(data.map((d) => Math.round(d.value * value)));
      });
      const percentId = percentAnimated.addListener(({ value }: { value: number }) => {
        setPercent(Math.round(value));
      });
      prevData.current = newVals;
      return () => {
        clearTimeout(timeout);
        animated.removeListener(id);
        percentAnimated.removeListener(percentId);
      };
    } else {
      setDisplayData(newVals);
      setPercent(targetPercent);
      setIsAnimating(false);
    }
  }, [data, animate, animationDuration, animationDelay]);

  // Disk sweep animation: use a mask overlay to reveal the pie chart from 0 to 360deg
  // This is a visual trick, not a true SVG mask, but works for most use cases
  // On web, maskImage/clipPath could be used, but on native, we use a View overlay
  const sweep = animated.interpolate({ inputRange: [0, 1], outputRange: [0, 360] });

  return (
    <View style={styles.container}>
      <View style={{ position: 'relative', width: screenWidth, height: 180, alignSelf: 'center' }}>
        {displayData.some(v => v > 0) && (
          <>
            <PieChart
              data={data.map((d, i) => ({
                name: d.name,
                population: displayData[i],
                color: d.color,
                legendFontColor: "#64748B",
                legendFontSize: 13,
              }))}
              width={screenWidth}
              height={180}
              chartConfig={{
                color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
              }}
              accessor={"population"}
              backgroundColor={"transparent"}
              paddingLeft={"90"}
              absolute
              hasLegend={false} // Remove built-in legend
              style={{ borderRadius: 16, alignSelf: 'center', position: 'absolute', left: 0, top: 0 }}
            />
            {/* White center cutout for donut effect */}
            <View
              style={{
                position: 'absolute',
                left: 130,
                top: 0,
                width: screenWidth,
                height: 180,
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 2,
                pointerEvents: 'none',
              }}
            >
              <View
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 55,
                  backgroundColor: '#fff',
                  position: 'absolute',
                  top: 35,
                  left: (screenWidth - 110) / 2,
                }}
              />
              {/* Centered percentage value */}
              <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#3B82F6', textAlign: 'center' }}>{percent}%</Text>
            </View>
          </>
        )}
        {/* Disk sweep mask overlay, only show while animating */}
        {isAnimating && (
          <Animated.View
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: animated.interpolate({ inputRange: [0, 1], outputRange: [screenWidth, 0] }),
              height: 180,
              backgroundColor: '#fff',
              borderRadius: 90,
              transform: [{ rotate: '0deg' }],
              opacity: 1,
            }}
          />
        )}
      </View>
      {/* Custom animated legend */}
      <View style={{ marginTop: 8, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
        {data.map((d, i) => (
          <View key={d.name} style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 8, marginBottom: 4 }}>
            <View style={{ width: 12, height: 12, backgroundColor: d.color, borderRadius: 6, marginRight: 6 }} />
            <Text style={{ color: '#22223B', fontWeight: 'bold', fontSize: 13 }}>{d.name}:</Text>
            <Text style={{ color: '#3B82F6', fontWeight: 'bold', fontSize: 13, marginLeft: 3 }}>{displayData[i]}</Text>
          </View>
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
