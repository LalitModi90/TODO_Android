import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Button, Card, CheckBox } from "@rneui/themed";
import { useDispatch } from "react-redux";
import { deleteTask, toggleTask } from "../features/tasks/tasksSlice";

const RenderTask = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <Card containerStyle={styles.taskCard}>
      <View style={styles.taskRow}>
        <CheckBox
          checked={item.completed}
          onPress={() => dispatch(toggleTask(item.id))}
          containerStyle={styles.checkbox}
          checkedIcon={
            <View style={[styles.checkboxBox, styles.checkboxBoxChecked]}>
              <Text style={styles.checkboxTick}>✓</Text>
            </View>
          }
          uncheckedIcon={<View style={styles.checkboxBox} />}
        />

        <View style={styles.taskInfo}>
          <Text style={[styles.taskTitle, item.completed && styles.completed]}>
            {item.title}
          </Text>

          <Text style={styles.description}>{item.description}</Text>
        </View>

        <Button
          title="Delete"
          type="clear"
          titleStyle={{ color: "#DC2626" }}
          onPress={() => dispatch(deleteTask(item.id))}
        />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  taskCard: {
    borderRadius: 12,
    marginHorizontal: 0,
    marginVertical: 7,
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    padding: 0,
    margin: 0,
    marginRight: 12,
    backgroundColor: "transparent",
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#4F46E5",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  checkboxBoxChecked: {
    backgroundColor: "#4F46E5",
  },
  checkboxTick: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  description: {
    color: "#64748B",
    fontSize: 12,
    marginTop: 4,
  },
  completed: {
    textDecorationLine: "line-through",
    color: "#94A3B8",
  },
});

export default RenderTask;
