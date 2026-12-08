import {type Task, useGetTasksQuery} from 'entities/task';
import {useCallback, useEffect, useMemo, useState} from 'react';
import type {Filter} from 'features/task-list';


export function useTasks(initial: Task[] = []): {
  tasks: Task[];                   // отфильтрованные задачи
  filter: Filter;                  // текущий фильтр
  setFilter: (f: Filter) => void;  // смена фильтра
  removeTask: (id: number) => void; // удаление задачи по ID
  changeStatusTask: (id: number, isCompleted: boolean) => void; // изменение состояния задачи по ID
} {

  const { data } = useGetTasksQuery();

  const [tasks, setTasks] = useState<Task[]>(initial);
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    if (data !== undefined) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTasks(data);
    }
  }, [data])

  const removeTask = useCallback((id: number) => {
    setTasks((tasks: Task[]) => tasks?.filter((task: Task) => task.id !== id) ?? []);
  }, []);

  const changeStatusTask = useCallback((id: number,isCompleted: boolean) => {
    setTasks((tasks: Task[]) => tasks?.map((task: Task) => {
      if (task.id === id) {
        return { ...task, completed: isCompleted };
      }
      return task;
    }) ?? []);
  }, []);

  const tasksFiltered = useMemo(() => tasks?.filter((task: Task) => {
    if (filter === 'all') {
      return task;
    } else if (filter === 'completed') {
      return task.completed;
    } else {
      return !task.completed
    }
  }) ?? [], [tasks, filter]);



  return {
    tasks: tasksFiltered,
    filter,
    setFilter,
    removeTask,
    changeStatusTask
  }
}