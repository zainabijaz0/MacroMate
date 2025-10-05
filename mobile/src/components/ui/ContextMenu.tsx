import React from "react";
import { Modal, View, Text, Pressable } from "react-native";

export function ContextMenu({
  visible,
  onClose,
  options,
}: {
  visible: boolean;
  onClose: () => void;
  options: { label: string; onPress: () => void }[];
}) {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.2)",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <View className="bg-white rounded-xl p-3 w-[80%]">
          {options.map((opt, i) => (
            <Pressable
              key={i}
              onPress={() => {
                opt.onPress();
                onClose();
              }}
              className="py-3"
            >
              <Text className="text-text-primary text-center">{opt.label}</Text>
            </Pressable>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}
