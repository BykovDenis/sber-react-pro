import {TaskList} from 'features/task-list/ui/TaskList.tsx';
import styles from './TaskWidget.module.css';

export const TasksWidget: React.FunctionComponent = () => {

  return <>
    <div className={styles['task-list-container']}>
        <TaskList />
    </div>
  </>
}