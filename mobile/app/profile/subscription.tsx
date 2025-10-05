import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Button } from "../../src/components/ui/Button";

export default function Subscription() {
  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">Subscription</Text>

      <View className="bg-white rounded-xl p-4 border border-neutral-200 mt-4">
        <Text className="text-base font-semibold text-text-primary">
          MacroMate Pro
        </Text>
        <Text className="text-sm text-text-secondary mt-1">
          Access advanced insights and unlimited logging.
        </Text>
        <View className="mt-3">
          <Button title="Manage" onPress={() => {}} />
        </View>
      </View>
    </ScrollView>
  );
}
