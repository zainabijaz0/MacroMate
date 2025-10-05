import React from "react";
import { TextInput, TextInputProps } from "react-native";
import { cn } from "../../utils/cn";

export function Input({
  className,
  ...props
}: TextInputProps & { className?: string }) {
  return (
    <TextInput
      className={cn(
        "px-4 py-3 rounded-lg border border-neutral-200 bg-white text-text-primary",
        "placeholder:text-text-muted",
        className,
      )}
      {...props}
    />
  );
}
