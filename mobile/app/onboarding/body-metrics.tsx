import React, { useMemo, useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Input } from "../../src/components/ui/Input";
import { Label } from "../../src/components/ui/Label";
import { Button } from "../../src/components/ui/Button";
import { router } from "expo-router";
import { setItem } from "../../src/utils/storage";

export default function BodyMetrics() {
  const [units, setUnits] = useState<"metric" | "imperial">("metric");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const parsedH = Number(height);
  const parsedW = Number(weight);

  const bmi = useMemo(() => {
    if (!parsedH || !parsedW) return null;
    if (units === "metric") {
      const hM = parsedH / 100; // cm -> m
      return parsedW / (hM * hM);
    } else {
      // inches and pounds -> BMI
      return (parsedW / (parsedH * parsedH)) * 703;
    }
  }, [parsedH, parsedW, units]);

  const valid = parsedH > 0 && parsedW > 0;

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">Body Metrics</Text>
      <Text className="mt-1 text-text-secondary">
        We'll use this to personalize your plan
      </Text>

      <View className="mt-5 gap-3">
        <View>
          <Label>Units</Label>
          <View className="flex-row gap-2 mt-2">
            {(
              [
                { k: "metric", t: "Metric" },
                { k: "imperial", t: "Imperial" },
              ] as const
            ).map((o) => (
              <Text
                key={o.k}
                onPress={() => setUnits(o.k)}
                className={
                  units === o.k
                    ? "px-4 py-2 rounded-full bg-primary text-white"
                    : "px-4 py-2 rounded-full bg-neutral-100 text-text-secondary"
                }
              >
                {o.t}
              </Text>
            ))}
          </View>
        </View>
        <View>
          <Label>{units === "metric" ? "Height (cm)" : "Height (in)"}</Label>
          <Input
            value={height}
            onChangeText={setHeight}
            keyboardType="number-pad"
            placeholder={units === "metric" ? "175" : "69"}
          />
        </View>
        <View>
          <Label>{units === "metric" ? "Weight (kg)" : "Weight (lb)"}</Label>
          <Input
            value={weight}
            onChangeText={setWeight}
            keyboardType="number-pad"
            placeholder={units === "metric" ? "70" : "154"}
          />
        </View>
        {bmi ? (
          <View className="mt-1">
            <Text className="text-sm text-text-secondary">
              Estimated BMI: {bmi.toFixed(1)}
            </Text>
          </View>
        ) : null}
      </View>

      <View className="mt-6">
        <Button
          title="Continue"
          disabled={!valid}
          onPress={async () => {
            await setItem("onboarding.bodyMetrics", {
              units,
              height: parsedH,
              weight: parsedW,
              bmi,
            });
            router.push("/onboarding/dietary-preferences");
          }}
        />
      </View>
    </ScrollView>
  );
}
