import React from "react";
import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          const map: Record<string, [string, string]> = {
            home: ["home-outline", "home"],
            log: ["list-outline", "list"],
            progress: ["bar-chart-outline", "bar-chart"],
            profile: ["person-outline", "person"],
          };
          const [off, on] = map[route.name] || ["ellipse-outline", "ellipse"];
          return (
            <Ionicons
              name={focused ? (on as any) : (off as any)}
              size={size}
              color={focused ? "#2FA4FF" : "#64748B"}
            />
          );
        },
      })}
    >
      <Tabs.Screen name="home" options={{ title: "Home" }} />
      <Tabs.Screen name="log" options={{ title: "Log" }} />
      <Tabs.Screen name="progress" options={{ title: "Progress" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}
