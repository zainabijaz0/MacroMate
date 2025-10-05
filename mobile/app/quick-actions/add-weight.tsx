import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Input } from "../../src/components/ui/Input";
import { Label } from "../../src/components/ui/Label";
import { Button } from "../../src/components/ui/Button";

export default function AddWeight() {
  const [date, setDate] = useState("");
  const [weight, setWeight] = useState("");

  const valid = /^\d{4}-\d{2}-\d{2}$/.test(date) && Number(weight) > 0;

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">Add Weight</Text>
      <Text className="mt-1 text-text-secondary">Track your progress</Text>

      <View className="mt-5 gap-3">
        <View>
          <Label>Date (YYYY-MM-DD)</Label>
          <Input value={date} onChangeText={setDate} placeholder="2025-01-01" />
        </View>
        <View>
          <Label>Weight</Label>
          <Input
            value={weight}
            onChangeText={setWeight}
            keyboardType="decimal-pad"
            placeholder="70"
          />
        </View>
      </View>

      <View className="mt-6">
        <Button
          title="Save"
          disabled={!valid}
          onPress={async () => {
            const Toast = (await import("react-native-toast-message")).default;
            Toast.show({ type: "success", text1: "Weight logged" });
          }}
        />
      </View>
    </ScrollView>
  );
}
