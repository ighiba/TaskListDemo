import type TaskModel from "@/models/TaskModel";

export default function toggleTaskById(id: string, list: TaskModel[]): TaskModel[] {
  const index = list.findIndex(task => task.id === id);
  if (index === -1) {
    return list;
  }

  const task = list[index];
  const updatedTask = { ...task, isCompleted: !task.isCompleted };
  let updatedList = list.slice();
  updatedList[index] = updatedTask;

  return updatedList;
}