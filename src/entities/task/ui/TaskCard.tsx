import type {Task} from 'entities/task';
import styles from './TaskCard.module.css';
import {RemoveButton} from 'shared/ui/RemoveButton';

type TaskCard = Task & {
  onTaskRemove: (id: string) => void;
}


export const TaskCard: React.FunctionComponent<TaskCard> = (props: TaskCard) => {
  return (<li className={styles['task-card']} id={props.id}>
    <p>{props.title}</p>
    <div className={styles['actions-container']}>
      <p><input type="checkbox" checked={props.completed}/></p>
      <p><RemoveButton onTaskRemove={props.onTaskRemove} id={props.id} /></p>
    </div>
  </li>)
}