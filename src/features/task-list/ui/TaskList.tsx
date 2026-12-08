import {type Task } from 'entities/task';
import {TaskCard} from 'entities/task';
import styles from './TaskList.module.css';
import { useTasks} from 'features/task-list';
import {TasksFilters} from 'features/task-list/ui/TasksFilters.tsx';

export const TaskList: React.FunctionComponent = () => {

  const {tasks, filter, removeTask, setFilter, changeStatusTask} = useTasks();

  return <>
    <TasksFilters activeFilter={filter} onFilterChange={setFilter}/>
    <ul className={styles['task-list']}>
      {tasks?.map((task: Task ) =>
        <TaskCard key={task.id} id={task.id} title={task.title} completed={task.completed} onTaskRemove={removeTask} onStatusTaskChange={changeStatusTask} />
      ) ?? []}
    </ul>
  </>
}