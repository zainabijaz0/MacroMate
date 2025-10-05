import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Input } from "../../src/components/ui/Input";
import { Label } from "../../src/components/ui/Label";
import { Button } from "../../src/components/ui/Button";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-3xl font-bold text-text-primary">
        Reset password
      </Text>
      <Text className="mt-1 text-text-secondary">
        We'll send a reset link to your email
      </Text>

      <View className="mt-5 gap-3">
        <View>
          <Label>Email Address</Label>
          <Input
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="you@example.com"
          />
        </View>
      </View>

      <View className="mt-6">
        <Button title="Send reset link" onPress={() => {}} />
      </View>
    </ScrollView>
  );
}
