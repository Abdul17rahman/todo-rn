import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  FlatList,
  Pressable,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const addTodo = () => {
    if (inputValue.trim() !== "") {
      setTodos([...todos, inputValue.trim()]);
      setInputValue("");
    }
  };

  const handleDeleteTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  return (
    <>
      <StatusBar style="auto" />
      <View style={styles.container}>
        <View style={styles.contentContainer}>
          <Text style={styles.titleText}>TodoApp</Text>
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Enter a todo"
              style={styles.todoInput}
              value={inputValue}
              onChangeText={setInputValue}
            />
            <View style={styles.inputButton}>
              <TouchableOpacity onPress={addTodo}>
                <Text style={styles.buttonText}>Add Todo</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.todoList}>
            <FlatList
              style={{ flex: 1 }}
              data={todos}
              renderItem={({ item, index }) => (
                <View style={styles.itemContainer}>
                  <Text style={styles.todoItem} key={index}>
                    {item}
                  </Text>
                  <Pressable onPress={() => handleDeleteTodo(index)}>
                    <Text style={styles.deleteButton}>X</Text>
                  </Pressable>
                </View>
              )}
              keyExtractor={(item, index) => index.toString()}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e4bbbb",
  },
  contentContainer: {
    flex: 1,
    margin: 10,
  },
  titleText: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 70,
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  todoInput: {
    flex: 2,
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    margin: 10,
    borderRadius: 15,
  },
  inputButton: {
    margin: 10,
    backgroundColor: "#f18467",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  todoList: {
    flex: 4,
    marginTop: 20,
    padding: 10,
    minHeight: 0,
  },
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "#f18467",
    borderRadius: 10,
    marginBottom: 10,
    color: "#fff",
  },
  todoItem: {
    padding: 10,
    fontSize: 15,
  },
  deleteButton: {
    color: "#f50a0a",
    fontWeight: "bold",
    borderRadius: 5,
  },
});
