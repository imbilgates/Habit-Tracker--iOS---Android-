import { useAuth } from "@/src/lib/auth-contex";
import { useHabitStore } from "@/src/store/habits";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, IconButton, Surface, Text } from "react-native-paper";

export default function Index() {
  const { signOut, user } = useAuth();
  const { habits, completedHabits, loadHabits, completeHabit, deleteHabit } =
    useHabitStore();

  useEffect(() => {
    if (user?.$id) {
      loadHabits(user.$id);
    }
  }, [user]);

  const isHabitCompleted = (title: string) => completedHabits.includes(title);

  const handleLogout = () => {
    signOut();
    router.push("/auth");
  };

  const userName = user?.email
    ? `${user.email.split("@")[0].replace(/[0-9]/g, "")}'s Habits`
    : "Your Habits";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineSmall" style={styles.title}>
          {userName}
        </Text>
        <Button mode="text" onPress={handleLogout} icon={"logout"}>
          Sign Out
        </Button>
      </View>
      {habits.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No Habits yet. Add one!</Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {habits.map((habit, key) => (
            <Surface
              key={key}
              style={[
                styles.card,
                isHabitCompleted(habit.title) && styles.cardCompleted,
              ]}
              elevation={0}
            >
              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{habit.title}</Text>
                  <View style={styles.actions}>
                    <IconButton
                      icon={
                        isHabitCompleted(habit.title)
                          ? "check-circle"
                          : "checkbox-blank-circle-outline"
                      }
                      iconColor={
                        isHabitCompleted(habit.title) ? "#4caf50" : "#ccc"
                      }
                      size={24}
                      onPress={() => completeHabit(habit.title)}
                    />
                    <IconButton
                      icon="delete-outline"
                      iconColor="#e53935"
                      size={24}
                      onPress={() => deleteHabit(habit.title)}
                    />
                  </View>
                </View>
                <Text style={styles.cardDescription}>{habit.description}</Text>
                <View style={styles.cardFooter}>
                  <View style={styles.streakBadge}>
                    <MaterialCommunityIcons
                      name="fire"
                      size={18}
                      color={"#ff9800"}
                    />
                    <Text style={styles.streakText}>
                      {habit.streak_count} day streak
                    </Text>
                  </View>
                  <View style={styles.frequencyBadge}>
                    <Text style={styles.frequencyText}>
                      {habit.frequency.charAt(0).toUpperCase() +
                        habit.frequency.slice(1)}
                    </Text>
                  </View>
                </View>
              </View>
            </Surface>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 50,
  },
  title: {
    fontWeight: "bold",
  },
  card: {
    marginBottom: 18,
    borderRadius: 18,
    backgroundColor: "#f7f2fa",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  cardCompleted: {
    opacity: 0.6,
  },
  cardContent: {
    padding: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#22223b",
  },
  cardDescription: {
    fontSize: 15,
    marginBottom: 16,
    color: "#6c6c80",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  streakBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff3e0",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  streakText: {
    marginLeft: 6,
    color: "#ff9800",
    fontWeight: "bold",
    fontSize: 14,
  },
  frequencyBadge: {
    backgroundColor: "#ede7f6",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  frequencyText: {
    color: "#7c4dff",
    fontWeight: "bold",
    fontSize: 14,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
  },
  emptyStateText: {
    color: "#666666",
  },
});
