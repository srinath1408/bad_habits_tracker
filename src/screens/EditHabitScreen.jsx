import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  Platform,
  TouchableOpacity,
  Text
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { getHabits, updateHabit } from "../../utils/habitStorage";
import PurpleButton from "../components/PurpleButton";

export default function EditHabitScreen({ route, navigation }) {
  const { habitId } = route.params;
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    const loadHabit = async () => {
      const habits = await getHabits();
      const habit = habits.find((h) => h.id === habitId);
      if (habit) {
        setTitle(habit.title);
        setStartDate(habit.startDate ? new Date(habit.startDate) : new Date());
      }
    };
    loadHabit();
  }, [habitId]);

  const onChangeDate = (event, selectedDate) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      setStartDate(selectedDate);
    }
  };

  const handleSave = async () => {
    if (title.trim() === "") {
      Alert.alert("Validation", "Habit title cannot be empty.");
      return;
    }
    const today = new Date();
    if (startDate > today) {
      Alert.alert("Invalid Date", "Start date cannot be in the future.");
      return;
    }

    const habits = await getHabits();
    const originalHabit = habits.find((h) => h.id === habitId);

    const updatedHabit = {
      id: habitId,
      title,
      startDate: startDate.toISOString(),
      checkIns: originalHabit?.checkIns || {},
    };

    await updateHabit(updatedHabit);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Edit habit title"
        value={title}
        onChangeText={setTitle}
        placeholderTextColor="#bbb"
      />

      <TouchableOpacity
        onPress={() => setShowDatePicker(true)}
        style={styles.datePickerButton}
      >
        <Text style={styles.datePickerText}>{startDate.toDateString()}</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={startDate}
          mode="date"
          display="spinner"
          maximumDate={new Date()}
          onChange={onChangeDate}
        />
      )}

      <PurpleButton title="Save Changes" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#121212" },
  input: {
    borderWidth: 1,
    borderColor: "#666",
    padding: 10,
    marginBottom: 20,
    borderRadius: 8,
    backgroundColor: "#1f1f1f",
    color: "#e0e0e0",
    top: 25,
  },
  datePickerButton: {
    padding: 12,
    backgroundColor: "#bb86fc",
    borderRadius: 8,
    marginBottom: 20,
    alignItems: "center",
    top: 25,
  },
  datePickerText: {
    color: "#121212",
    fontWeight: "bold",
  },
});
