import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type Props = {
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  disabled?: boolean;
};

export default function ConfirmCancelButtons({
  confirmLabel,
  onConfirm,
  onCancel,
  disabled = false,
}: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, styles.cancel]}
        onPress={onCancel}
      >
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.confirm, disabled && styles.disabled]}
        onPress={onConfirm}
        disabled={disabled}
      >
        <Text style={styles.confirmText}>{confirmLabel}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  cancel: {
    backgroundColor: "#E6E3FA",
  },
  confirm: {
    backgroundColor: "#FE9F4D",
  },
  disabled: {
    opacity: 0.6,
  },
  cancelText: {
    color: "#000",
    fontWeight: "600",
  },
  confirmText: {
    color: "#000",
    fontWeight: "600",
  },
});
