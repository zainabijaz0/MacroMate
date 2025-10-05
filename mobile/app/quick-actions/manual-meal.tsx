import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Input } from "../../src/components/ui/Input";
import { Label } from "../../src/components/ui/Label";
import { Button } from "../../src/components/ui/Button";

export default function ManualMeal() {
  const [name, setName] = useState("");
  const [cal, setCal] = useState("");
  const [p, setP] = useState("");
  const [c, setC] = useState("");
  const [f, setF] = useState("");

  const valid = name && /^[0-9]*\.?[0-9]+$/.test(cal || "0");

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">Manual Meal</Text>
      <Text className="mt-1 text-text-secondary">Enter nutrition details</Text>

      <View className="mt-5 gap-3">
        <View>
          <Label>Name</Label>
          <Input
            value={name}
            onChangeText={setName}
            placeholder="Chicken wrap"
          />
        </View>
        <View>
          <Label>Calories (kcal)</Label>
          <Input
            value={cal}
            onChangeText={setCal}
            keyboardType="decimal-pad"
            placeholder="450"
          />
        </View>
        <View className="flex-row gap-3">
          <View className="flex-1">
            <Label>Protein (g)</Label>
            <Input
              value={p}
              onChangeText={setP}
              keyboardType="decimal-pad"
              placeholder="30"
            />
          </View>
          <View className="flex-1">
            <Label>Carbs (g)</Label>
            <Input
              value={c}
              onChangeText={setC}
              keyboardType="decimal-pad"
              placeholder="40"
            />
          </View>
          <View className="flex-1">
            <Label>Fat (g)</Label>
            <Input
              value={f}
              onChangeText={setF}
              keyboardType="decimal-pad"
              placeholder="15"
            />
          </View>
        </View>
      </View>

      <View className="mt-6">
        <Button
          title="Save"
          disabled={!valid}
          onPress={async () => {
            const Toast = (await import("react-native-toast-message")).default;
            Toast.show({ type: "success", text1: "Meal saved" });
          }}
        />
      </View>
    </ScrollView>
  );
}
