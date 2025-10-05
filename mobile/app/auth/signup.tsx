import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Input } from "../../src/components/ui/Input";
import { Label } from "../../src/components/ui/Label";
import { Button } from "../../src/components/ui/Button";
import { Checkbox } from "../../src/components/ui/Checkbox";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agree, setAgree] = useState(false);

  const valid =
    name &&
    email.includes("@") &&
    password.length >= 6 &&
    confirm === password &&
    agree;

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-3xl font-bold text-text-primary">
        Join MacroMate
      </Text>
      <Text className="mt-1 text-text-secondary">
        Start your personalized health journey today
      </Text>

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
        <View>
          <Label>Confirm Password</Label>
          <Input
            value={confirm}
            onChangeText={setConfirm}
            secureTextEntry
            placeholder="••••••••"
          />
        </View>
        <View className="flex-row items-center gap-2">
          <Checkbox checked={agree} onChange={setAgree} />
          <Text className="text-sm text-text-secondary">
            I agree to the Terms of Service and Privacy Policy
          </Text>
        </View>
      </View>

      <View className="mt-6">
        <Button
          title="Create Account"
          disabled={!valid}
          onPress={async () => {
            const Toast = (await import("react-native-toast-message")).default;
            Toast.show({ type: "success", text1: "Account created" });
          }}
        />
      </View>
    </ScrollView>
  );
}
