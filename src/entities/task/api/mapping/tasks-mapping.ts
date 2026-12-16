import type {Task} from 'entities/task';
import type {TaskDto} from 'entities/task/model/task-dto.ts';


export function tasksMapping(tasksSource: TaskDto[]): Task[] {
  return tasksSource?.map((task: TaskDto) => ({
    id: task.id,
    title: task.title,
    completed: task.completed,
  })) ?? []
}