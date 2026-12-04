import React, { useEffect } from "react";
import { View, StyleSheet, FlatList, ActivityIndicator } from "react-native";
import { Text, Card } from "@rneui/themed";
import { useSelector, useDispatch } from "react-redux";
import { fetchTasks } from "../tasks/tasksSlice";
import RenderTask from "../../components/renderTask";
import AddTask from "../../components/AddTask";

export default function HomeScreen() {
  const { tasks, loading, error } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  // [STEP 4] Load all tasks from the backend when HomeScreen opens
  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const completedTasks = tasks.filter((task) => task.completed).length;

  return (
    <View style={styles.container}>
      <Text h3 style={styles.heading}>
        My Tasks
      </Text>

      <Text style={styles.subtitle}>Stay organized and get things done.</Text>

      <View style={{ gap: 16 }}>
        <Card containerStyle={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Today's Progress</Text>

          <Text style={styles.progress}>
            {completedTasks} / {tasks.length} Completed
          </Text>
        </Card>

        <AddTask />
      </View>

      <Text h4 style={styles.sectionTitle}>
        Your Tasks
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RenderTask item={item} />}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator size="large" color="#4F46E5" style={{ marginTop: 25 }} />
          ) : error ? (
            <Text style={styles.emptyText}>Error: {error}</Text>
          ) : (
            <Text style={styles.emptyText}>
              No tasks yet. Add your first task!
            </Text>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 16,
    paddingTop: 50,
  },
  heading: {
    color: "#0F172A",
  },
  subtitle: {
    color: "#64748B",
    marginTop: 5,
  },
  summaryCard: {
    borderRadius: 12,
    marginHorizontal: 0,
    marginTop: 20,
    padding: 18,
  },
  summaryTitle: {
    color: "#64748B",
    fontSize: 14,
  },
  progress: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 8,
    color: "#4F46E5",
  },
  sectionTitle: {
    marginTop: 25,
    marginBottom: 5,
    color: "#0F172A",
  },
  emptyText: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 25,
  },
});
