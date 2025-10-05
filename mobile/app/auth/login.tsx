import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Input } from "../../src/components/ui/Input";
import { Label } from "../../src/components/ui/Label";
import { Button } from "../../src/components/ui/Button";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-3xl font-bold text-text-primary">Sign in</Text>
      <Text className="mt-1 text-text-secondary">Welcome back</Text>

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
        <View>
          <Label>Password</Label>
          <Input
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="••••••••"
          />
        </View>
      </View>

      <View className="mt-6">
        <Button
          title="Sign in"
          onPress={async () => {
            const { setSecureItem } = await import("../../src/utils/secure");
            const Toast = (await import("react-native-toast-message")).default;
            await setSecureItem("auth.token", "demo-token");
            Toast.show({ type: "success", text1: "Signed in" });
          }}
        />
      </View>
    </ScrollView>
  );
}
