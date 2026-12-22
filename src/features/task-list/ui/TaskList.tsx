import {type Task } from 'entities/task';
import {TaskCard} from 'entities/task';
import { useTasks} from 'features/task-list';
import {TasksFilters} from 'features/task-list/ui/TasksFilters.tsx';
import List from '@dbykov-ui-kit/core/list';

export const TaskList: React.FunctionComponent = () => {

  const {tasks, filter, removeTask, setFilter, changeStatusTask} = useTasks();

  return <>
    <TasksFilters activeFilter={filter} onFilterChange={setFilter}/>
    <List type="list">
      {tasks?.map((task: Task ) =>
        <TaskCard key={task.id} id={task.id} title={task.title} completed={task.completed} onTaskRemove={removeTask} onStatusTaskChange={changeStatusTask} />
      ) ?? []}
    </List>
  </>
}