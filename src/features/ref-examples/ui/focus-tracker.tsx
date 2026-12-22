import {type FocusEvent, type FunctionComponent, useRef} from 'react';
import Input from '@dbykov-ui-kit/core/input';
import Typography from '@dbykov-ui-kit/core/typography';
import Button from '@dbykov-ui-kit/core/button';
import styles from './index.module.css'

export const FocusTracker: FunctionComponent = () => {


  const refCountChangeFocus = useRef<number>(0);
  const refInput1 = useRef<HTMLInputElement | null>(null);
  const lastFocusedRef = useRef<Element | null>(null);


  const onFocusBtnClick = () =>{
    if (refInput1?.current) {
      refInput1.current.focus();
    }
  }

  const onFocusCounterInputChange = (evt: FocusEvent<HTMLInputElement>) => {
    const activeElement = evt.currentTarget;
    if (lastFocusedRef.current !== activeElement) {
      if (lastFocusedRef.current !== null) {
        refCountChangeFocus.current += 1;
        console.log(refCountChangeFocus.current);
      }
      lastFocusedRef.current = activeElement;
    }
  }

  return <div className={styles.container}>
    <Typography variant="Phrase">FocusTracker</Typography>
    <Input name="input-1" variant="outlined" width={200} ref={refInput1} onFocus={onFocusCounterInputChange} />
    <Input name="input-2" variant="outlined" width={200} onFocus={onFocusCounterInputChange} />
    <Button onClick={onFocusBtnClick}>Set focus to first Input</Button>
  </div>
}