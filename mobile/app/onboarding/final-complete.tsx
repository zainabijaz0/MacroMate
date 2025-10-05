import React from "react";
import { View, Text } from "react-native";
import { Button } from "../../src/components/ui/Button";
import { router } from "expo-router";

export default function FinalComplete() {
  return (
    <View className="flex-1 items-center justify-center bg-neutral-50 p-4">
      <Text className="text-2xl font-bold text-text-primary">
        You're all set! 🎉
      </Text>
      <Text className="mt-2 text-text-secondary text-center">
        Your personalized plan is ready.
      </Text>
      <View className="mt-6 w-full max-w-[300px]">
        <Button
          title="Go to app"
          onPress={() => router.replace("/(tabs)/home")}
        />
      </View>
    </View>
  );
}
