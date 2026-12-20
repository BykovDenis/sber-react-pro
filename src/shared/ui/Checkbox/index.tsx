import type {ChangeEvent, FunctionComponent} from 'react';
import {useTheme} from '@dbykov-ui-kit/core/styles';
import UIKitCheckbox from '@dbykov-ui-kit/core/checkbox';

type CheckboxProps = {
  checked: boolean,
  onChange?: (id: number, checked: boolean) => void,
  id: number,
  name: string
  label: string
}

export const Checkbox: FunctionComponent<CheckboxProps> = (props: CheckboxProps) => {
  const theme = useTheme();

  const onCheckboxClick = (evt: ChangeEvent<HTMLInputElement>) => {
    const element = evt.currentTarget;
    if (props.onChange) {
      props.onChange(props.id, element.checked);
    }
  }

  return <>
    <UIKitCheckbox label={props.label} id={props.id.toString()} name={props.name} onChange={onCheckboxClick} checked={props.checked} color={theme.palette.primary.main} />
  </>
}