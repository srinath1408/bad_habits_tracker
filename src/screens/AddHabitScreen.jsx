import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { addHabit } from "../../utils/habitStorage";
import PurpleButton from "../components/PurpleButton";
export default function AddHabitScreen({ navigation }) {
  const [title, setTitle] = useState("");

  const handleAdd = async () => {
  if (title.trim() === "") return;
  const newHabit = {
    id: Date.now().toString(),
    title,
    startDate: new Date().toISOString(),
    checkIns: {},
  };
  console.log("Adding habit:", newHabit); // 👈 ADD THIS
  await addHabit(newHabit);
  navigation.goBack();
};


  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter habit name..."
        value={title}
        onChangeText={setTitle}
      />
      <PurpleButton title="Add Habit" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, top: 25 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 20,
    borderRadius: 8,
  },
});
