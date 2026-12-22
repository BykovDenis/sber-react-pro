import type {Task} from 'entities/task';
import styles from './TaskCard.module.css';
import {RemoveButton} from 'shared/ui/RemoveButton';
import {memo} from 'react';
import {Checkbox} from 'shared/ui/Checkbox';
import ListItem from '@dbykov-ui-kit/core/list-item';

type TaskCardProps = Task & {
  onTaskRemove: (id: number) => void,
  onStatusTaskChange: (id: number, isCompleted: boolean) => void,
}

export const TaskCard: React.FunctionComponent<TaskCardProps> = memo(function TaskCard(props: TaskCardProps) {
  const id: string = props.id.toString();
  return (<ListItem type="text"  className={styles.taskCard}>
    <div className={styles.actionsContainer}>
      <Checkbox label={props.title} checked={props.completed} id={props.id} name={id} onChange={props.onStatusTaskChange} />
      <RemoveButton onTaskRemove={props.onTaskRemove} id={props.id} />
    </div>
  </ListItem>)
});