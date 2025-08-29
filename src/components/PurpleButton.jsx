import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function PurpleButton({ title, onPress, colorOverride, disabled }) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        colorOverride && { backgroundColor: colorOverride },
        disabled && styles.disabledButton,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#bb86fc",
    padding: 12,
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: "#3700b3",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.7,
    shadowRadius: 5,
    elevation: 6,
    alignItems: "center",
     top: 20,
  },
  buttonText: {
    color: "#121212",
    fontWeight: "bold",
    fontSize: 16,
  },
  disabledButton: {
    backgroundColor: "#6d46b6",
    shadowOpacity: 0,
    elevation: 0,
  },
});
