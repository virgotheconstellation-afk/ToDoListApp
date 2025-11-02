// app/index.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  StatusBar,
  Alert,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";

type Task = { id: string; title: string };

const Item = ({ title, onDelete }: { title: string; onDelete: () => void }) => (
  <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
    <TouchableOpacity onPress={onDelete}>
      <Text style={styles.delete}>🗑️</Text>
    </TouchableOpacity>
  </View>
);

export default function Index() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState("");

  const addTask = () => {
    const trimmed = text.trim();
    if (!trimmed) return Alert.alert("Enter a task");
    setTasks([{ id: Date.now().toString(), title: trimmed }, ...tasks]);
    setText("");
    setVisible(false);
  };

  const deleteTask = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>To-Do List</Text>

        <TouchableOpacity style={styles.addButton} onPress={() => setVisible(true)}>
          <Text style={styles.addText}>+ Add Task</Text>
        </TouchableOpacity>

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item title={item.title} onDelete={() => deleteTask(item.id)} />
          )}
          ListEmptyComponent={<Text style={styles.empty}>No tasks yet!</Text>}
          contentContainerStyle={{ paddingBottom: 24 }}
        />

        <Modal visible={visible} transparent animationType="slide" onRequestClose={() => setVisible(false)}>
          <View style={styles.overlay}>
            <View style={styles.modal}>
              <TextInput
                style={styles.input}
                placeholder="Enter a new task"
                value={text}
                onChangeText={setText}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={addTask}
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.cancel} onPress={() => setVisible(false)}>
                  <Text>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.save, { opacity: text.trim() ? 1 : 0.6 }]}
                  onPress={addTask}
                  disabled={!text.trim()}
                >
                  <Text style={{ color: "#fff", fontWeight: "700" }}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, marginTop: StatusBar.currentHeight || 0, padding: 10, backgroundColor: "#FDF9F3" },
  header: { fontSize: 28, fontWeight: "bold", textAlign: "center", color: "#841617", marginVertical: 10 },
  addButton: { backgroundColor: "#841617", padding: 12, borderRadius: 8, alignSelf: "center", marginBottom: 10 },
  addText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f9c2ff",
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
  },
  title: { fontSize: 18 },
  delete: { fontSize: 18 },
  empty: { textAlign: "center", color: "#666", marginTop: 20 },
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)", justifyContent: "center", alignItems: "center" },
  modal: { backgroundColor: "#fff", padding: 20, borderRadius: 10, width: "80%" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 15 },
  modalButtons: { flexDirection: "row", justifyContent: "flex-end", gap: 10 },
  cancel: { padding: 10 },
  save: { backgroundColor: "#841617", padding: 10, borderRadius: 6 },
});
