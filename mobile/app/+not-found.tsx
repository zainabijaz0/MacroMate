import React from "react";
import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function NotFound() {
  return (
    <View className="flex-1 items-center justify-center bg-neutral-50 p-4">
      <Text className="text-2xl font-bold text-text-primary">
        Page not found
      </Text>
      <Link href="/(tabs)/home">
        <Text className="mt-2 text-primary">Go Home</Text>
      </Link>
    </View>
  );
}
