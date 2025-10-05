import React from "react";
import { View, Text, ScrollView, Alert } from "react-native";
import { Button } from "../../src/components/ui/Button";

export default function SecurityPrivacy() {
  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">
        Security & Privacy
      </Text>
      <Text className="mt-1 text-text-secondary">
        Manage your data and account control
      </Text>

      <View className="mt-5 gap-3">
        <View className="bg-white rounded-xl p-4 border border-neutral-200">
          <Text className="text-base font-semibold text-text-primary">
            Export Data
          </Text>
          <Text className="text-sm text-text-secondary mt-1">
            Download your personal data as JSON.
          </Text>
          <View className="mt-3">
            <Button
              title="Export"
              onPress={() =>
                Alert.alert("Export", "Your data export has started.")
              }
            />
          </View>
        </View>
        <View className="bg-white rounded-xl p-4 border border-neutral-200">
          <Text className="text-base font-semibold text-text-primary">
            Delete Account
          </Text>
          <Text className="text-sm text-text-secondary mt-1">
            Permanently remove your data from this device.
          </Text>
          <View className="mt-3">
            <Button
              title="Delete"
              variant="secondary"
              onPress={() =>
                Alert.alert(
                  "Delete",
                  "Your data has been removed from this device.",
                )
              }
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
