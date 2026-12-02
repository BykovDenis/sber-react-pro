import type {Task} from 'entities/task';
import styles from './TaskCard.module.css';
import {RemoveButton} from 'shared/ui/RemoveButton';
import {memo} from 'react';
import {Checkbox} from 'shared/ui/Checkbox';

type TaskCard = Task & {
  onTaskRemove: (id: string) => void;
  onStatusTaskChange: (id: string, isCompleted: boolean) => void;
}

export const TaskCard: React.FunctionComponent<TaskCard> = memo(function TaskCard(props: TaskCard) {
  return (<li className={styles['task-card']}>
    <label className={styles.label} htmlFor={props.id}>{props.title}</label>
    <div className={styles['actions-container']}>
      <Checkbox checked={props.completed} id={props.id} name={props.id} onChange={props.onStatusTaskChange} />
      <RemoveButton onTaskRemove={props.onTaskRemove} id={props.id} />
    </div>
  </li>)
});