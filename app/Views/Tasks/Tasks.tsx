import TaskModel, { createTask } from "@/models/TaskModel";
import { useNavigation } from "expo-router";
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
  };

  const handleDonePress = (task: TaskModel) => {
    setTasks(prev => prev.map(t => t.id === task.id ? { ...t, isCompleted: !t.isCompleted } : t));
  };

  const remainingCount = React.useMemo(
    () => tasks.filter(task => !task.isCompleted).length,
    [tasks]
  );

  const navigation = useNavigation();
  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: `Remaining tasks: ${remainingCount}`,
      headerRight: () => (
        <Button title="Add Task" onPress={handleAddTask}/>
      ),
    });
  }, [navigation, handleAddTask, remainingCount]);

  return (
    <View style={styles.container}>
      <TaskList tasks={tasks} onDonePress={handleDonePress} />
    </View>
  )
}