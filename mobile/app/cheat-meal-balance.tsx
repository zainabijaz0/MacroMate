import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";

export default function CheatMealBalance() {
  const size = 200;
  const stroke = 16;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const balance = 0.65; // remaining ratio

  return (
    <View className="flex-1 items-center justify-center bg-neutral-50 p-4">
      <Text className="text-2xl font-bold text-text-primary">
        Cheat Meal Balance
      </Text>
      <View className="mt-6">
        <Svg width={size} height={size}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke="#EEF2F6"
            strokeWidth={stroke}
            fill="none"
          />
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke="#36C9B0"
            strokeWidth={stroke}
            strokeDasharray={`${c * balance} ${c}`}
            strokeLinecap="round"
            fill="none"
            rotation={-90}
            originX={size / 2}
            originY={size / 2}
          />
        </Svg>
      </View>
      <Text className="mt-4 text-text-secondary">65% balance remaining</Text>
    </View>
  );
}
