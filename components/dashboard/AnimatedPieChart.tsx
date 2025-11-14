import React, { useEffect, useRef } from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { G, Path } from "react-native-svg";

interface PieData {
  name: string;
  value: number;
  color: string;
}

interface AnimatedPieChartProps {
  data: PieData[];
  size?: number;
  strokeWidth?: number;
}

const Animated = require('react-native').Animated;

function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  var angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeArc(x: number, y: number, radius: number, startAngle: number, endAngle: number) {
  var start = polarToCartesian(x, y, radius, endAngle);
  var end = polarToCartesian(x, y, radius, startAngle);
  var largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  var d = [
    "M", start.x, start.y,
    "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
    "L", x, y,
    "Z",
  ].join(" ");
  return d;
}

export const AnimatedPieChart: React.FC<AnimatedPieChartProps> = ({ data, size = 180, strokeWidth = 0 }) => {
  const AnimatedSvg = Animated.createAnimatedComponent(Svg);
  const animated = useRef(new Animated.Value(0)).current;
  const [displayData, setDisplayData] = React.useState<number[]>(data.map(d => d.value));
  const [legendData, setLegendData] = React.useState<number[]>(data.map(d => d.value));
  const prevData = useRef<number[]>(data.map(d => d.value));
  const hasAnimated = useRef(false);

  useEffect(() => {
    const newVals = data.map(d => d.value);
    const prevVals = prevData.current;
    const valuesChanged = newVals.length !== prevVals.length || newVals.some((v, i) => v !== prevVals[i]);
    if (valuesChanged) {
      animated.setValue(0);
      Animated.timing(animated, {
        toValue: 1,
        duration: 900,
        useNativeDriver: false,
      }).start(({ finished }: { finished: boolean }) => {
        if (finished) {
          setDisplayData(newVals);
          setLegendData(newVals.map(v => Math.round(v)));
        }
      });
      const id = animated.addListener(({ value }: { value: number }) => {
        setDisplayData(newVals.map(v => v * value));
        setLegendData(newVals.map(v => Math.round(v * value)));
      });
      prevData.current = newVals;
      hasAnimated.current = true;
      return () => animated.removeListener(id);
    } else {
      setDisplayData(newVals);
      setLegendData(newVals.map(v => Math.round(v)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const total = data.reduce((sum, d) => sum + d.value, 0);
  let startAngle = 0;
  const center = size / 2;
  const radius = center - strokeWidth;

  return (
    <View style={styles.container}>
      <AnimatedSvg width={size} height={size}>
        <G>
          {data.map((d, i) => {
            const value = displayData[i];
            const angle = total === 0 ? 0 : (value / total) * 360;
            const endAngle = startAngle + angle;
            const path = describeArc(center, center, radius, startAngle, endAngle);
            const slice = (
              <Path
                key={d.name}
                d={path}
                fill={d.color}
                stroke={"#fff"}
                strokeWidth={strokeWidth}
              />
            );
            startAngle = endAngle;
            return slice;
          })}
        </G>
      </AnimatedSvg>
      {/* Custom animated legend */}
      <View style={{ marginTop: 8, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
        {data.map((d, i) => (
          <View key={d.name} style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 8, marginBottom: 4 }}>
            <View style={{ width: 12, height: 12, backgroundColor: d.color, borderRadius: 6, marginRight: 6 }} />
            <Text style={{ color: '#22223B', fontWeight: 'bold', fontSize: 13 }}>{d.name}:</Text>
            <Text style={{ color: '#3B82F6', fontWeight: 'bold', fontSize: 13, marginLeft: 3 }}>{legendData[i]}</Text>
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
