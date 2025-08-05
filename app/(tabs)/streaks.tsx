import { useAuth } from "@/src/lib/auth-contex";
import { useHabitStore } from "@/src/store/habits";
import { useEffect } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";

export default function StreaksScreen() {
  const { user } = useAuth();
  const { loadHabits, getStreaks } = useHabitStore();

  useEffect(() => {
    if (user) {
      loadHabits(user.$id);
    }
  }, [user]);

  const habitStreaks = getStreaks().sort(
    (a, b) => b.bestStreak - a.bestStreak
  );
  const badgeStyles = [styles.badge1, styles.badge2, styles.badge3];

  return (
    <View style={styles.container}>
      {habitStreaks.length > 0 ? (
        <>
          <View style={styles.rankingContainer}>
            <Text style={styles.rankingTitle}>🏅 Top Streaks</Text>
            {habitStreaks.slice(0, 3).map((item, index) => (
              <View key={index} style={styles.rankingRow}>
                <View style={[styles.rankingBadge, badgeStyles[index]]}>
                  <Text style={styles.rankingBadgeText}>{index + 1}</Text>
                </View>
                <Text style={styles.rankingHabit}>{item.habit.title}</Text>
                <Text style={styles.streakCount}>{item.bestStreak}🔥</Text>
              </View>
            ))}
          </View>

          <ScrollView style={{ marginTop: 16 }}>
            {habitStreaks.map((item, index) => (
              <Card key={index} style={styles.card}>
                <Card.Title
                  title={item.habit.title}
                  subtitle={item.habit.description}
                  titleStyle={styles.cardTitle}
                  subtitleStyle={styles.cardSubtitle}
                />
                <Card.Content>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>✅ Total:</Text>
                    <Text style={styles.cardValue}>{item.total}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>🔥 Current Streak:</Text>
                    <Text style={styles.cardValue}>{item.streak}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>🏆 Best Streak:</Text>
                    <Text style={styles.cardValue}>{item.bestStreak}</Text>
                  </View>
                </Card.Content>
              </Card>
            ))}
          </ScrollView>
        </>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>
            No streaks yet. Start building your habits!
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f9f9f9" },
  rankingContainer: { marginTop: 32 },
  rankingTitle: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 12,
  },
  rankingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  rankingBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  rankingBadgeText: { color: "#fff", fontWeight: "bold" },
  rankingHabit: { flex: 1, fontWeight: "600", color: "#333" },
  streakCount: { fontWeight: "bold", color: "#ff6600" },
  badge1: { backgroundColor: "gold" },
  badge2: { backgroundColor: "silver" },
  badge3: { backgroundColor: "#cd7f32" }, // bronze

  card: {
    marginBottom: 12,
    borderRadius: 12,
    elevation: 3,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#777",
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  cardLabel: {
    fontWeight: "600",
    color: "#444",
  },
  cardValue: {
    fontWeight: "bold",
    color: "#222",
  },

  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  emptyStateText: {
    fontSize: 16,
    textAlign: "center",
    color: "#666",
  },
});
