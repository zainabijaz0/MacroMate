import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Input } from "../../src/components/ui/Input";
import { Label } from "../../src/components/ui/Label";
import { Button } from "../../src/components/ui/Button";
import { router } from "expo-router";
import { setItem } from "../../src/utils/storage";

export default function BasicInfo() {
  const [name, setName] = useState("");
  const [sex, setSex] = useState<"male" | "female" | "other" | "">("");
  const [age, setAge] = useState("");

  const valid =
    Boolean(name) &&
    Boolean(sex) &&
    /^\d+$/.test(age) &&
    Number(age) > 0 &&
    Number(age) < 120;

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">
        Basic Information
      </Text>
      <Text className="mt-1 text-text-secondary">Tell us a bit about you</Text>

      <View className="mt-5 gap-3">
        <View>
          <Label>Full Name</Label>
          <Input
            value={name}
            onChangeText={setName}
            placeholder="Alex Johnson"
          />
        </View>
        <View>
          <Label>Age</Label>
          <Input
            value={age}
            onChangeText={setAge}
            keyboardType="number-pad"
            placeholder="28"
          />
        </View>
        <View>
          <Label>Sex</Label>
          <View className="flex-row gap-2 mt-2">
            {(
              [
                { k: "male", t: "Male" },
                { k: "female", t: "Female" },
                { k: "other", t: "Other" },
              ] as const
            ).map((o) => (
              <Text
                key={o.k}
                onPress={() => setSex(o.k)}
                className={
                  sex === o.k
                    ? "px-4 py-2 rounded-full bg-primary text-white"
                    : "px-4 py-2 rounded-full bg-neutral-100 text-text-secondary"
                }
              >
                {o.t}
              </Text>
            ))}
          </View>
        </View>
      </View>

      <View className="mt-6">
        <Button
          title="Continue"
          disabled={!valid}
          onPress={async () => {
            await setItem("onboarding.basicInfo", {
              name,
              sex,
              age: Number(age),
            });
            router.push("/onboarding/body-metrics");
          }}
        />
      </View>
    </ScrollView>
  );
}
