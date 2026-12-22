import type { ReactNode } from 'react';
import styles from './index.module.css';
import cn from 'classnames';
import Button from '@dbykov-ui-kit/core/button';

type FilterButtonProps = {
  children: ReactNode;
  isActive?: boolean;
  onClick: (evt: React.MouseEvent<HTMLButtonElement>) => void;
}

export const FilterButton: React.FunctionComponent<FilterButtonProps> = (props: FilterButtonProps) => {

  const buttonStyles = cn({
    [styles.button]: true,
    [styles.buttonActive]: props.isActive,
  })

  return(
    <Button variant="text" onClick={props.onClick} className={buttonStyles}>{props.children}</Button>
  )
}
