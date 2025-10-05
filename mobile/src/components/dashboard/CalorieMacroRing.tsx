import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";

export function CalorieMacroRing({
  calories = 1200,
  target = 2000,
  protein = 80,
  carbs = 150,
  fat = 50,
}: {
  calories?: number;
  target?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
}) {
  const size = 160;
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const progress = Math.min(1, calories / target);

  const segments = [
    { value: protein, color: "#3AB795" },
    { value: carbs, color: "#2FA4FF" },
    { value: fat, color: "#FFB259" },
  ];
  const sum = segments.reduce((a, b) => a + b.value, 0) || 1;
  let offset = 0;

  return (
    <View className="items-center">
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
          stroke="#1E293B"
          strokeOpacity={0.08}
          strokeWidth={stroke}
          fill="none"
        />
        {segments.map((s, i) => {
          const frac = s.value / sum;
          const length = c * frac * progress;
          const circle = (
            <Circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              stroke={s.color}
              strokeWidth={stroke}
              strokeDasharray={`${length} ${c}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
              fill="none"
              rotation={-90}
              originX={size / 2}
              originY={size / 2}
            />
          );
          offset += length;
          return circle;
        })}
      </Svg>
      <View className="items-center -mt-24">
        <Text className="text-2xl font-bold text-text-primary">{calories}</Text>
        <Text className="text-sm text-text-secondary">of {target} kcal</Text>
      </View>
      <View className="mt-3 flex-row gap-3">
        <Legend color="#3AB795" label="P" value={protein} />
        <Legend color="#2FA4FF" label="C" value={carbs} />
        <Legend color="#FFB259" label="F" value={fat} />
      </View>
    </View>
  );
}

function Legend({
  color,
  label,
  value,
}: {
  color: string;
  label: string;
  value: number;
}) {
  return (
    <View className="flex-row items-center gap-1">
      <View
        style={{
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: color,
        }}
      />
      <Text className="text-xs text-text-secondary">
        {label}: {value}g
      </Text>
    </View>
  );
}
