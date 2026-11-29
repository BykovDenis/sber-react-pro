import type {Task} from 'entities/task';
import {TaskCard} from 'entities/task';
import styles from './TaskList.module.css';
import {type Filter, useTasks} from 'features/task-list';
import {TasksFilters} from 'features/task-list/ui/TasksFilters.tsx';

export const TaskList: React.FunctionComponent = () => {
  const {tasks, filter, removeTask, setFilter} = useTasks([]);

  const onFilterChange = (filterName: Filter) => {
    setFilter(filterName);
  }

  return <>
    <TasksFilters activeFilter={filter} onFilterChange={onFilterChange}/>
    <ul className={styles['task-list']}>
      {tasks?.map((task: Task) =>
        <TaskCard key={task.id} id={task.id} title={task.title} completed={task.completed} onTaskRemove={removeTask}/>
      ) ?? []}
    </ul>
  </>
}