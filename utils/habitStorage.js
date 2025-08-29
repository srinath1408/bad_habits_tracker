import AsyncStorage from "@react-native-async-storage/async-storage";

const HABITS_KEY = "habits";

export const getHabits = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(HABITS_KEY);
    if (jsonValue != null) {
      const parsed = JSON.parse(jsonValue);
      return Array.isArray(parsed) ? parsed : []; // always return array
    }
    return [];
  } catch (e) {
    console.error("Error getting habits:", e);
    return [];
  }
};

export const addHabit = async (habit) => {
  try {
    const habits = await getHabits();
    const updated = [...habits, habit];
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Error adding habit:", e);
    return [];
  }
};
export const updateHabit = async (updatedHabit) => {
  try {
    const habits = await getHabits();
    const updated = habits.map((h) =>
      h.id === updatedHabit.id ? updatedHabit : h
    );
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Error updating habit:", e);
    return [];
  }
};

export const deleteHabit = async (id) => {
  try {
    const habits = await getHabits();
    const updated = habits.filter((h) => h.id !== id);
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Error deleting habit:", e);
    return [];
  }
};
