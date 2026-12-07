import type {Task} from 'entities/task';
import {useCallback, useMemo, useState} from 'react';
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
  changeStatusTask: (id: string, isCompleted: boolean) => void; // изменение состояния задачи по ID
} {

  const [tasks, setTasks] = useState<Task[]>(initial);
  const [filter, setFilter] = useState<Filter>('all');

  const removeTask = useCallback((id: string) => {
    setTasks((tasks: Task[]) => tasks?.filter((task: Task) => task.id !== id) ?? []);
  }, []);

  const changeStatusTask = useCallback((id: string,isCompleted: boolean) => {
    setTasks((tasks: Task[]) => tasks?.map((task: Task) => {
      if (task.id === id) {
        return { ...task, completed: isCompleted };
      }
      return task;
    }) ?? []);
  }, []);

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
    removeTask,
    changeStatusTask
  }
}