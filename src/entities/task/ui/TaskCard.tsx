import type {Task} from 'entities/task';
import styles from './TaskCard.module.css';
import {RemoveButton} from 'shared/ui/RemoveButton';
import {memo} from 'react';
import {Checkbox} from 'shared/ui/Checkbox';

type TaskCardProps = Task & {
  onTaskRemove: (id: number) => void,
  onStatusTaskChange: (id: number, isCompleted: boolean) => void,
}

export const TaskCard: React.FunctionComponent<TaskCardProps> = memo(function TaskCard(props: TaskCardProps) {
  const id: string = props.id.toString();
  return (<li className={styles['task-card']}>
    <label className={styles.label} htmlFor={id}>{props.title}</label>
    <div className={styles['actions-container']}>
      <Checkbox checked={props.completed} id={props.id} name={id} onChange={props.onStatusTaskChange} />
      <RemoveButton onTaskRemove={props.onTaskRemove} id={props.id} />
    </div>
  </li>)
});