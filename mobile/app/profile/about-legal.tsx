import React from "react";
import { View, Text, ScrollView } from "react-native";

export default function AboutLegal() {
  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">
        About & Legal
      </Text>
      <Text className="mt-2 text-text-secondary">
        MacroMate helps you track nutrition and wellness. This app is not a
        substitute for professional medical advice.
      </Text>
      <Text className="mt-4 text-text-secondary">
        Terms of Service and Privacy Policy apply.
      </Text>
    </ScrollView>
  );
}
