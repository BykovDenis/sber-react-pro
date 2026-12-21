import {type FunctionComponent, useRef} from 'react';
import Typography from '@dbykov-ui-kit/core/typography';
import Button from '@dbykov-ui-kit/core/button';
import type {ClickData} from 'features/ref-examples/model/click-data.ts';
import styles from './index.module.css'

export const ClickTimer: FunctionComponent = () => {

  const clickTimerRef = useRef<ClickData>({ startTime: null, clickCount: 0 });

  const onBtnClick = () =>{
    if (clickTimerRef.current.startTime === null) {
      clickTimerRef.current.startTime = Date.now();
      clickTimerRef.current.clickCount += 1;
    } else {
      clickTimerRef.current.clickCount += 1;
      console.log('diff time =', Date.now() - clickTimerRef.current.startTime);
      console.log('count click =', clickTimerRef.current.clickCount);
    }
  }

  return <div className={styles.container}>
    <Typography variant="Phrase">ClickTimer</Typography>
    <Button onClick={onBtnClick}>Click me!</Button>
  </div>
}