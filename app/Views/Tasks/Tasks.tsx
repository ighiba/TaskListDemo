import { createTask } from "@/models/TaskModel";
import { View } from "react-native";
import TaskList from "./elements/TaskList/TaskList";
import styles from "./Tasks.styles";

export default function Tasks() {
  const tasks = [
    createTask("Task 1"),
    createTask("Task 2"),
    createTask("Task 3"),
  ]
  
  return (
    <View style={styles.container}>
      <TaskList tasks={tasks} />
    </View>
  )
}