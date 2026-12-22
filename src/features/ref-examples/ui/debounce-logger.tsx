import styles from './index.module.css';
import Input from '@dbykov-ui-kit/core/input';
import {type ChangeEvent, useRef} from 'react';
import Typography from '@dbykov-ui-kit/core/typography';

const TIMEOUT_DEBOUNCE = 1000;

export const DebounceLogger = () => {

  const refSetTimeout = useRef<number | null>(null);

  const onInputChange = (evt: ChangeEvent<HTMLInputElement>) => {
    const element = evt.target;
    if (refSetTimeout.current) {
      clearTimeout(refSetTimeout.current);
    }
    refSetTimeout.current = setTimeout(() => {
      console.log(element.value);
    }, TIMEOUT_DEBOUNCE);
  }

  return <div className={styles.container}>
    <Typography variant="Phrase">DebounceLogger</Typography>
    <Input id="input1" variant="outlined" name="input1" onChange={onInputChange}  width={200} isNotRunDebounce={true} />
  </div>;
}