import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  TextInput,
  FlatList,
  Modal,
  Image,
  Pressable,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons"; // trash icon

export default function App() {
  const [enteredTaskText, setEnteredTaskText] = useState("");
  const [toDoList, setToDoList] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  function taskInputHandler(text) {
    setEnteredTaskText(text);
  }

  function addTaskHandler() {
    const trimmed = enteredTaskText.trim();
    if (!trimmed) return;
    setToDoList((current) => [
      ...current,
      { text: trimmed, id: Math.random().toString() },
    ]);
    setEnteredTaskText("");
    setModalVisible(false);
  }

  function deleteItemHandler(id) {
    setToDoList((current) => current.filter((item) => item.id !== id));
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Image
          source={require("./assets/images/ou-logo.png")}
          style={styles.logo}
          resizeMode="contain"
          onError={() => console.warn("OU logo not found — using fallback.")}
        />
        <Text style={styles.title}>Sooner To-Do List</Text>
      </View>

      <View style={styles.container}>
        <View style={styles.actionsRow}>
          <Button
            title="Add Task"
            color="#841617"
            onPress={() => setModalVisible(true)}
          />
        </View>

        <View style={styles.listCard}>
          <Text style={styles.sectionTitle}>Your Tasks</Text>

          <FlatList
            data={toDoList}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                No tasks yet. Tap “Add Task” to begin.
              </Text>
            }
            renderItem={({ item }) => (
              <View style={styles.todoItem}>
                <Text style={styles.todoText} numberOfLines={2}>
                  {item.text}
                </Text>
                <Pressable
                  onPress={() => deleteItemHandler(item.id)}
                  accessibilityLabel={`Delete ${item.text}`}
                  style={({ pressed }) => [
                    styles.trashButton,
                    pressed && styles.trashPressed,
                  ]}
                >
                  <FontAwesome name="trash" size={18} color="#841617" />
                </Pressable>
              </View>
            )}
          />
        </View>
      </View>

      {/* Add Task Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Pressable
              onPress={() => setModalVisible(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </Pressable>

            <Text style={styles.modalTitle}>Add a New Task</Text>
            <TextInput
              style={styles.textInput}
              placeholder="e.g., Study for exam"
              placeholderTextColor="#7A6F6F"
              value={enteredTaskText}
              onChangeText={taskInputHandler}
              returnKeyType="done"
              onSubmitEditing={addTaskHandler}
            />
            <View style={styles.modalButtons}>
              <View style={[styles.modalBtn, { marginRight: 10 }]}>
                <Button
                  title="Cancel"
                  color="#7A6F6F"
                  onPress={() => {
                    setEnteredTaskText("");
                    setModalVisible(false);
                  }}
                />
              </View>
              <View style={styles.modalBtn}>
                <Button title="Add" color="#841617" onPress={addTaskHandler} />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/* Styling */
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#841617" },
  header: {
    backgroundColor: "#841617",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  logo: { width: 44, height: 44, marginRight: 12 },
  title: {
    color: "#FDF9F2",
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  container: { flex: 1, backgroundColor: "#FDF9F2", padding: 16 },
  actionsRow: { marginBottom: 12, alignItems: "flex-start" },
  listCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E6E2D9",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#1C1C1C", marginBottom: 6 },
  emptyText: { textAlign: "center", color: "#7A6F6F", paddingVertical: 24 },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E6E2D9",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  todoText: { flex: 1, color: "#1C1C1C", fontSize: 16, fontWeight: "600", paddingRight: 10 },
  trashButton: { backgroundColor: "#F8E8E8", borderRadius: 20, padding: 6 },
  trashPressed: { backgroundColor: "#F2D4D4" },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)", justifyContent: "center", padding: 20 },
  modalCard: { backgroundColor: "#FFFFFF", borderRadius: 14, padding: 16, borderWidth: 1, borderColor: "#E6E2D9" },
  closeButton: { alignSelf: "flex-end", marginBottom: 8 },
  closeButtonText: { fontSize: 22, color: "#841617" },
  modalTitle: { fontSize: 18, fontWeight: "800", color: "#1C1C1C", marginBottom: 8 },
  textInput: { borderWidth: 1, borderColor: "#E6E2D9", borderRadius: 8, padding: 10, fontSize: 16, backgroundColor: "#FFFFFF" },
  modalButtons: { flexDirection: "row", justifyContent: "flex-end", marginTop: 12 },
  modalBtn: { minWidth: 96 },
});
