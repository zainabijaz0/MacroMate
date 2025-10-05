import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Card, CardTitle, CardDescription } from "../../src/components/ui/Card";
import { Link } from "expo-router";

export default function Profile() {
  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">Profile</Text>
      <View className="mt-4 gap-3">
        <Link href="/profile/preferences" asChild>
          <Card>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>Units, dietary and more</CardDescription>
          </Card>
        </Link>
        <Link href="/profile/connected-apps" asChild>
          <Card>
            <CardTitle>Connected Apps</CardTitle>
            <CardDescription>Integrations</CardDescription>
          </Card>
        </Link>
        <Link href="/profile/security-privacy" asChild>
          <Card>
            <CardTitle>Security & Privacy</CardTitle>
            <CardDescription>Manage data and access</CardDescription>
          </Card>
        </Link>
        <Link href="/profile/subscription" asChild>
          <Card>
            <CardTitle>Subscription</CardTitle>
            <CardDescription>Plan and billing</CardDescription>
          </Card>
        </Link>
        <Link href="/profile/about-legal" asChild>
          <Card>
            <CardTitle>About & Legal</CardTitle>
            <CardDescription>Terms and privacy</CardDescription>
          </Card>
        </Link>
      </View>
    </ScrollView>
  );
}
