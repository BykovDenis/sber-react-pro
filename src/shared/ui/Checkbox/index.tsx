import type {ChangeEvent, FunctionComponent} from 'react';
import styles from './Checkbox.module.css';

type CheckboxProps = {
  checked: boolean,
  onChange?: (id: number, checked: boolean) => void,
  id: number,
  name: string
}

export const Checkbox: FunctionComponent<CheckboxProps> = (props: CheckboxProps) => {

  const onCheckboxClick = (evt: ChangeEvent<HTMLInputElement>) => {
    const element = evt.currentTarget;
    if (props.onChange) {
      props.onChange(props.id, element.checked);
    }
  }

  return <>
    <input className={styles.checkbox} type="checkbox" id={props.id.toString()} name={props.name} onChange={onCheckboxClick} checked={props.checked}/>
  </>
}