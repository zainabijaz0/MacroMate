import React from "react";
import { Tabs } from "expo-router";
import { View, Text } from "react-native";

function TabBarIcon({ label, focused }: { label: string; focused: boolean }) {
  return (
    <View className="items-center justify-center">
      <Text className={focused ? "text-primary font-semibold" : "text-text-secondary"}>{label}</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" options={{ title: "Home", tabBarIcon: ({ focused }) => <TabBarIcon label="Home" focused={focused} /> }} />
      <Tabs.Screen name="log" options={{ title: "Log", tabBarIcon: ({ focused }) => <TabBarIcon label="Log" focused={focused} /> }} />
      <Tabs.Screen name="progress" options={{ title: "Progress", tabBarIcon: ({ focused }) => <TabBarIcon label="Progress" focused={focused} /> }} />
      <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: ({ focused }) => <TabBarIcon label="Profile" focused={focused} /> }} />
    </Tabs>
  );
}
