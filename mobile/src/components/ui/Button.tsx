import React from "react";
import { Pressable, Text, PressableProps } from "react-native";
import { cn } from "../../utils/cn";

type Variant = "primary" | "secondary" | "ghost";

export type ButtonProps = PressableProps & {
  title: string;
  variant?: Variant;
};

export function Button({ title, variant = "primary", className, ...props }: ButtonProps & { className?: string }) {
  const base = "px-5 py-3 rounded-lg items-center justify-center active:opacity-80";
  const variants: Record<Variant, string> = {
    primary: "bg-primary text-white",
    secondary: "bg-secondary text-white",
    ghost: "bg-transparent",
  };
  return (
    <Pressable accessibilityRole="button" className={cn(base, variants[variant], className)} {...props}>
      <Text className={cn("text-base font-semibold", variant === "ghost" ? "text-text-primary" : "text-white")}>{title}</Text>
    </Pressable>
  );
}
