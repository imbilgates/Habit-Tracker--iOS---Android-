import { useAuth } from "@/src/lib/auth-contex";
import { useHabitStore } from "@/src/store/habits";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from "react-native";
import {
  Button,
  SegmentedButtons,
  Text,
  TextInput,
  useTheme,
} from "react-native-paper";

const FREQUENCIES = ["daily", "weekly", "monthly"];
type Frequency = (typeof FREQUENCIES)[number];

const AddHabit = () => {
  const [text, setText] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [frequency, setFrequency] = useState<Frequency>("daily");
  const [error, setError] = useState<string>("");

  const theme = useTheme();
  const { user } = useAuth();
  const { addHabit } = useHabitStore();

  const handleSubmit = async () => {
    if (!text || !description) {
      setError("All fields are required.");
      return;
    }

    setError("");

    await addHabit({
      title: text,
      description,
      frequency,
      userId: user?.$id ?? "",
    });

    setText("");
    setDescription("");
    setFrequency("daily");
    router.push("/(tabs)")
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TextInput
        label={"Title"}
        value={text}
        onChangeText={setText}
        mode="outlined"
        style={styles.input}
      />
      <TextInput
        label={"Description"}
        value={description}
        onChangeText={setDescription}
        mode="outlined"
        style={styles.input}
      />
      <View style={styles.frequencyContainer}>
        <SegmentedButtons
          value={frequency}
          onValueChange={(value) => setFrequency(value as Frequency)}
          buttons={FREQUENCIES.map((frq) => ({
            value: frq,
            label: frq.charAt(0).toUpperCase() + frq.slice(1),
          }))}
        />
      </View>
      {error && <Text style={{ color: theme.colors.error }}>{error}</Text>}
      <Button
        mode="contained"
        onPress={handleSubmit}
        disabled={!text || !description}
      >
        Add Habit
      </Button>
    </KeyboardAvoidingView>
  );
};

export default AddHabit;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
  },
  input: {
    marginBottom: 16,
  },
  frequencyContainer: {
    marginBottom: 24,
  },
});
