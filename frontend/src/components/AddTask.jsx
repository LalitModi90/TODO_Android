import React, { useRef, useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  Modal,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Button, Text } from "@rneui/themed";
import { useDispatch } from "react-redux";
import { addTask } from "../features/tasks/tasksSlice";

export default function AddTask() {
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const titleInputRef = useRef(null);
  const descInputRef = useRef(null);
  const titleTextRef = useRef("");
  const descTextRef = useRef("");
  const dispatch = useDispatch();

  const resetForm = () => {
    titleTextRef.current = "";
    descTextRef.current = "";
    titleInputRef.current?.clear();
    descInputRef.current?.clear();
    setError("");
  };

  const handleClose = () => {
    resetForm();
    setVisible(false);
  };

  // [STEP 5] Send new task to backend API via Redux async thunk
  const handleAddTask = async () => {
    const trimmedTitle = titleTextRef.current.trim();
    const trimmedDesc = descTextRef.current.trim();
    if (!trimmedTitle) {
      setError("Please enter a task title");
      return;
    }

    try {
      await dispatch(
        addTask({
          title: trimmedTitle,
          description: trimmedDesc,
        }),
      ).unwrap();

      handleClose();
    } catch (err) {
      setError(err.message || "Failed to save task");
    }
  };

  return (
    <View>
      <Button
        title="+ Add Task"
        onPress={() => setVisible(true)}
        buttonStyle={styles.addButton}
      />

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={handleClose}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.modalOverlay}
        >
          <Pressable style={styles.backdrop} onPress={handleClose} />

          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />

            <Text h4 style={styles.sheetTitle}>
              Add New Task
            </Text>

            <TextInput
              ref={titleInputRef}
              style={styles.input}
              placeholder="Task title"
              placeholderTextColor="#94A3B8"
              autoFocus
              onChangeText={(text) => {
                titleTextRef.current = text;
                if (error) setError("");
              }}
            />

            <TextInput
              ref={descInputRef}
              style={[styles.input, styles.descInput]}
              placeholder="Description (optional)"
              placeholderTextColor="#94A3B8"
              multiline
              onChangeText={(text) => {
                descTextRef.current = text;
              }}
            />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <View style={styles.actions}>
              <Button
                title="Cancel"
                type="outline"
                onPress={handleClose}
                containerStyle={styles.actionBtn}
                buttonStyle={styles.cancelButton}
                titleStyle={{ color: "#64748B" }}
              />

              <Button
                title="Save Task"
                onPress={handleAddTask}
                containerStyle={styles.actionBtn}
                buttonStyle={styles.saveButton}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  addButton: {
    backgroundColor: "#4F46E5",
    borderRadius: 10,
    paddingVertical: 13,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15, 23, 42, 0.45)",
  },
  sheet: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 28,
    gap: 12,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#CBD5E1",
    alignSelf: "center",
    marginBottom: 4,
  },
  sheetTitle: {
    color: "#0F172A",
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#0F172A",
  },
  descInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  errorText: {
    color: "#DC2626",
    fontSize: 13,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 4,
  },
  actionBtn: {
    flex: 1,
  },
  cancelButton: {
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingVertical: 12,
  },
  saveButton: {
    backgroundColor: "#4F46E5",
    borderRadius: 10,
    paddingVertical: 12,
  },
});
