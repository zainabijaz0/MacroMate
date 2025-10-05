import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Input } from "../../src/components/ui/Input";
import { Label } from "../../src/components/ui/Label";
import { Button } from "../../src/components/ui/Button";

export default function LogWater() {
  const [ml, setMl] = useState("");
  const valid = Number(ml) > 0;

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">Log Water</Text>
      <Text className="mt-1 text-text-secondary">Stay hydrated</Text>

      <View className="mt-5 gap-3">
        <View>
          <Label>Amount (ml)</Label>
          <Input
            value={ml}
            onChangeText={setMl}
            keyboardType="number-pad"
            placeholder="250"
          />
        </View>
      </View>

      <View className="mt-6">
        <Button
          title="Add"
          disabled={!valid}
          onPress={async () => {
            const Toast = (await import("react-native-toast-message")).default;
            Toast.show({ type: "success", text1: "Water added" });
          }}
        />
      </View>
    </ScrollView>
  );
}
