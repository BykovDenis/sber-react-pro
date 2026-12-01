import type {Task} from 'entities/task';
import { useMemo, useState} from 'react';
import type {Filter} from 'features/task-list';

const tasksInitial: Task[] = [
  {
    id: 'first',
    title: 'Первая задача',
    completed: true
  },
  {
    id: 'second',
    title: 'Вторая задача',
    completed: true
  },
  {
    id: 'third',
    title: 'Третья задача',
    completed: true
  },
  {
    id: 'thourth',
    title: 'Четвертая задача',
    completed: false
  },
];



export function useTasks(initial: Task[] = tasksInitial): {
  tasks: Task[];                   // отфильтрованные задачи
  filter: Filter;                  // текущий фильтр
  setFilter: (f: Filter) => void;  // смена фильтра
  removeTask: (id: string) => void; // удаление задачи по ID
} {

  const [tasks, setTasks] = useState<Task[]>(initial);
  const [filter, setHookFilter] = useState<Filter>('all');

  const setFilter = (f: Filter) => {
    setHookFilter(f);
  }

  const removeTask = (id: string) => {
    setTasks((tasks: Task[]) => tasks?.filter((task: Task) => task.id !== id) ?? []);
  }

  const tasksFiltered = useMemo(() => tasks.filter((task: Task) => {
    if (filter === 'all') {
      return task;
    } else if (filter === 'completed') {
      return task.completed;
    } else {
      return !task.completed
    }
  }), [tasks, filter]);

  return {
    tasks: tasksFiltered,
    filter,
    setFilter,
    removeTask
  }
}