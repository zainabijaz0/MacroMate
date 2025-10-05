import React, { PropsWithChildren } from "react";
import { View, Text } from "react-native";
import { cn } from "../../utils/cn";

export function Card({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <View className={cn("bg-white rounded-xl p-4 shadow-sm", className)}>
      {children}
    </View>
  );
}

export function CardTitle({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <Text className={cn("text-lg font-semibold text-text-primary", className)}>
      {children}
    </Text>
  );
}

export function CardDescription({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <Text className={cn("mt-1 text-sm text-text-secondary", className)}>
      {children}
    </Text>
  );
}
