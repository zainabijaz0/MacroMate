import React from "react";
import { Pressable, View } from "react-native";

export function Checkbox({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={() => onChange(!checked)}
      className="w-5 h-5 rounded border border-neutral-300 items-center justify-center"
    >
      {checked ? <View className="w-3 h-3 bg-primary rounded" /> : null}
    </Pressable>
  );
}
