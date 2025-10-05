import React from "react";
import { View } from "react-native";
import Svg, { Path } from "react-native-svg";

export function LineChart({
  data = [60, 61, 62, 61.5, 61, 60.8, 60.5],
}: {
  data?: number[];
}) {
  const width = 320;
  const height = 120;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);

  const d = data
    .map((v, i) => {
      const x = i * stepX;
      const y = height - ((v - min) / range) * height;
      return `${i === 0 ? "M" : "L"}${x},${y}`;
    })
    .join(" ");

  return (
    <View className="bg-white rounded-xl p-4">
      <Svg width={width} height={height}>
        <Path d={d} fill="none" stroke="#2FA4FF" strokeWidth={3} />
      </Svg>
    </View>
  );
}
