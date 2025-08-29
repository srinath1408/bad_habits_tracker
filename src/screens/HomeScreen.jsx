import React, { useState, useCallback } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getHabits, deleteHabit } from "../../utils/habitStorage";
import PurpleButton from "../components/PurpleButton";
export default function HomeScreen({ navigation }) {
  const [habits, setHabits] = useState([]);

  const loadHabits = async () => {
    const data = await getHabits();
    console.log("Loaded habits:", data);
    // filter out any invalid entries
    const cleaned = Array.isArray(data) ? data.filter(h => h && h.title) : [];
    setHabits(cleaned);
  };

  useFocusEffect(
    useCallback(() => {
      loadHabits();
    }, [])
  );

  const handleDelete = async (id) => {
    const updated = await deleteHabit(id);
    const cleaned = Array.isArray(updated) ? updated.filter(h => h && h.title) : [];
    setHabits(cleaned);
  };

  const renderHabit = ({ item }) => {
    if (!item) return null;

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("HabitDetails", { habitId: item.id })}
      >
        <Text style={styles.title}>{item.title || "Untitled Habit"}</Text>
        <Text style={styles.date}>
          Started: {item.startDate ? new Date(item.startDate).toDateString() : "Unknown"}
        </Text>
        <PurpleButton title="Delete" onPress={() => handleDelete(item.id)} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <PurpleButton title="Add Habit" onPress={() => navigation.navigate("AddHabit")} />

      {habits.length === 0 ? (
        <Text style={styles.emptyText}>No habits yet. Add one!</Text>
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(item, index) => (item?.id ? item.id : index.toString())}
          renderItem={renderHabit}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, top: 25 },
  emptyText: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#555" },
  card: {
    padding: 20,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    backgroundColor: "#fafafa",
    top: 25,
    marginBottom:10,
  },
  title: { fontSize: 18, fontWeight: "bold" },
  date: { fontSize: 14, color: "#666", marginTop: 4 },
});
