import TaskModel from "@/models/TaskModel";
import { FlatList } from "react-native";
import styles from "./TaskList.styles";
import TaskListItem from "./TaskListItem";

type Props = {
  tasks: TaskModel[];
}

export default function TaskList({ tasks }: Props) {
  const renderItem = ({ item }: { item: TaskModel }) => {
    return <TaskListItem task={item} />
  }

  return (
    <FlatList 
      style={styles.container}
      data={tasks}
      renderItem={renderItem}
    />
  )
}