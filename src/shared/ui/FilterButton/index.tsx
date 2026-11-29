import type { ReactNode } from 'react';
import styles from './index.module.css';
import cn from 'classnames';

type FilterButtonProps = {
  children: ReactNode;
  isActive?: boolean;
  onClick: (evt: React.MouseEvent<HTMLButtonElement>) => void;
}

export const FilterButton: React.FunctionComponent<FilterButtonProps> = (props: FilterButtonProps) => {

  const buttonStyles = cn({
    [styles.button]: true,
    [styles['button-active']]: props.isActive,
  })

  return(
    <button onClick={props.onClick} className={buttonStyles}>{props.children}</button>
  )
}
