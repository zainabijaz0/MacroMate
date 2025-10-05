import React, { PropsWithChildren } from "react";
import { Text } from "react-native";
import { cn } from "../../utils/cn";

export function Label({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <Text className={cn("text-sm font-medium text-text-secondary", className)}>
      {children}
    </Text>
  );
}
