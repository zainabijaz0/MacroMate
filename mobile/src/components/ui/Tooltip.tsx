import React, { PropsWithChildren, useState } from "react";
import { View, Text } from "react-native";

export function Tooltip({
  text,
  children,
}: PropsWithChildren<{ text: string }>) {
  const [visible, setVisible] = useState(false);
  return (
    <View
      onTouchStart={() => setVisible(true)}
      onTouchEnd={() => setVisible(false)}
      style={{ position: "relative" }}
    >
      {children}
      {visible ? (
        <View
          style={{
            position: "absolute",
            top: -32,
            left: 0,
            paddingHorizontal: 8,
            paddingVertical: 4,
            backgroundColor: "#0F172A",
            borderRadius: 6,
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 12 }}>{text}</Text>
        </View>
      ) : null}
    </View>
  );
}
