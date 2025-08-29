import React from "react";
import { View, Text, StyleSheet, TouchableWithoutFeedback } from "react-native";

export default function SplashScreen({ navigation }) {
  const handlePress = () => {
  navigation.reset({
    index: 0,
    routes: [{ name: "Home" }],
  });
};


  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <View style={styles.container}>
        <Text style={styles.title}>Bad Habit Tracker</Text>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#bb86fc",
    fontSize: 36,
    fontWeight: "bold",
  },
});
