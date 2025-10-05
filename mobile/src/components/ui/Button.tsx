import React from "react";
import { Pressable, Text, PressableProps } from "react-native";
import * as Haptics from "expo-haptics";
import { cn } from "../../utils/cn";

type Variant = "primary" | "secondary" | "ghost";

export type ButtonProps = PressableProps & {
  title: string;
  variant?: Variant;
};

export function Button({
  title,
  variant = "primary",
  className,
  disabled,
  onPress,
  ...props
}: ButtonProps & { className?: string }) {
  const base =
    "px-5 py-3 rounded-lg items-center justify-center active:opacity-80";
  const variants: Record<Variant, string> = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    ghost: "bg-transparent",
  };
  const textColor = variant === "ghost" ? "text-text-primary" : "text-white";
  return (
    <Pressable
      accessibilityRole="button"
      className={cn(
        base,
        variants[variant],
        disabled && "opacity-50",
        className,
      )}
      disabled={disabled}
      onPress={async (e) => {
        try {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        } catch {}
        onPress?.(e);
      }}
      {...props}
    >
      <Text className={cn("text-base font-semibold", textColor)}>{title}</Text>
    </Pressable>
  );
}
