import {type FunctionComponent, type ReactNode, useEffect, useRef} from 'react';
import styles from './index.module.css';
import FlexContainer from '@dbykov-ui-kit/core/flex-container';

type DialogProps = {
  children: ReactNode;
  isOpen: boolean;
  height: number | string;
  width: number | string;
}

export const Dialog: FunctionComponent<DialogProps> = (props: DialogProps) => {

  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (props.isOpen) {
      dialog?.current?.showModal();
    } else {
      dialog?.current?.close();
    }
  }, [props.isOpen])

  return <dialog className={styles.dialog} ref={dialog}>
    <FlexContainer minHeight={props.height} minWidth={props.width} justifyContent="flex-start" alignItems="center" flexDirection="column" margin="10px 15px">
      {props.children}
    </FlexContainer>
  </dialog>
}