import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getHabits, updateHabit } from "../../utils/habitStorage";
import PurpleButton from "../components/PurpleButton";

export default function HabitDetailsScreen({ route, navigation }) {
  const { habitId } = route.params;
  const [habit, setHabit] = useState(null);
  const [history, setHistory] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      const loadHabit = async () => {
        const habits = await getHabits();
        const found = habits.find((h) => h.id === habitId);
        if (found) {
          setHabit(found);

          const today = new Date();
          const start = new Date(found.startDate);
          const days = [];

          for (let i = 6; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            const key = d.toISOString().split("T")[0];

            // Include if day >= startDate or it is today
            if (d >= start || d.toDateString() === today.toDateString()) {
              days.push({ date: key, status: found.checkIns[key] ?? null });
            }
          }

          // Ensure today is included in case loop missed it (unlikely but safe)
          const todayKey = today.toISOString().split("T")[0];
          if (!days.some((day) => day.date === todayKey)) {
            days.push({ date: todayKey, status: found.checkIns[todayKey] ?? null });
          }

          setHistory(days);
        }
      };
      loadHabit();
    }, [habitId])
  );

  const markToday = async (status) => {
    if (!habit) return;
    const todayKey = new Date().toISOString().split("T")[0];

    const updatedHabit = {
      ...habit,
      checkIns: { ...habit.checkIns, [todayKey]: status },
    };

    await updateHabit(updatedHabit);
    setHabit(updatedHabit);

    setHistory((prev) =>
      prev.map((h) => (h.date === todayKey ? { ...h, status } : h))
    );
  };

  // Calculate consecutive streak counting backwards from today
  const streak = (() => {
    let count = 0;
    for (let i = history.length - 1; i >= 0; i--) {
      const day = history[i];
      if (day.status === true) {
        count++;
      } else {
        break;
      }
    }
    return count;
  })();

  const todayKey = new Date().toISOString().split("T")[0];
  const todayDate = new Date(todayKey);
  const habitStartDate = habit ? new Date(habit.startDate.split("T")[0]) : null;
// Enable marking today if today >= startDate (compare date-only)
const canMarkToday = habitStartDate ? todayDate >= habitStartDate : false;


  const renderDay = ({ item }) => (
    <View style={styles.dayItem}>
      <Text style={styles.dayText}>{item.date}</Text>
      <Text style={styles.status}>
        {item.status === true ? "✅" : item.status === false ? "❌" : "⏳"}
      </Text>
    </View>
  );

  if (!habit) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "#e0e0e0" }}>Loading habit...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{habit.title}</Text>
      <Text style={styles.streak}>🔥 Streak: {streak} days</Text>

      <PurpleButton title="Mark Today as ✅" onPress={() => markToday(true)} disabled={!canMarkToday} />
      <PurpleButton title="Mark Today as ❌" onPress={() => markToday(false)} disabled={!canMarkToday} colorOverride="#cf6679" />
      <PurpleButton title="Edit Habit" onPress={() => navigation.navigate("EditHabit", { habitId: habit.id })} />

      <Text style={styles.historyTitle}>Last 7 Days</Text>
      <FlatList data={history} renderItem={renderDay} keyExtractor={item => item.date} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#121212" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10, color: "#bb86fc", top: 10},
  streak: { fontSize: 18, marginBottom: 20, color: "#e0e0e0",  top: 10},
  historyTitle: { fontSize: 20, fontWeight: "600", marginVertical: 30, color: "#bb86fc", top: 10 },
  dayItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  dayText: { fontSize: 14, color: "#e0e0e0" },
  status: { fontSize: 18 },
});
