import TaskModel from "@/models/TaskModel";
import { Text, View } from "react-native";
import styles from "./TaskListItem.styles";

type Props = {
  task: TaskModel;
}

export default function TaskListItem({ task }: Props) {
  return (
    <View style={styles.container} key={task.id}>
      <Text>{task.title}</Text>
    </View>
  )
}