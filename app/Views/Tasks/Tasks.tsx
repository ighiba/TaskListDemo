import TaskModel, { createTask } from "@/models/TaskModel";
import React from "react";
import { Button, View } from "react-native";
import TaskList from "./elements/TaskList/TaskList";
import styles from "./Tasks.styles";

export default function Tasks() {
  const [tasks, setTasks] = React.useState<TaskModel[]>([
    createTask("Task 1"),
    createTask("Task 2"),
    createTask("Task 3"),
  ]);

  const handleAddTask = () => {
    setTasks(prev => [...prev, createTask(`Task ${prev.length + 1}`)]);
  }

  const handleDonePress = (task: TaskModel) => {
    setTasks(prev => prev.map(t => t.id === task.id ? { ...t, isCompleted: !t.isCompleted } : t));
  }

  return (
    <View style={styles.container}>
      <Button title="Add Task" onPress={handleAddTask}/>
      <TaskList tasks={tasks} onDonePress={handleDonePress} />
    </View>
  )
}