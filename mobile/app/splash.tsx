import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { Button } from "../src/components/ui/Button";
import { router } from "expo-router";

export default function Splash() {
  return (
    <View className="flex-1 items-center justify-center bg-neutral-50 p-4">
      <Text className="text-3xl font-bold text-text-primary">MacroMate</Text>
      <Text className="mt-2 text-text-secondary">
        Your AI-powered nutrition companion
      </Text>
      <View className="mt-6 w-full max-w-[300px]">
        <Button
          title="Continue"
          onPress={() => router.replace("/(tabs)/home")}
        />
      </View>
    </View>
  );
}
