import styles from './index.module.css';
import {type ChangeEvent, useEffect, useRef, useState} from 'react';
import Typography from '@dbykov-ui-kit/core/typography';
import Input from '@dbykov-ui-kit/core/input';

export const PreviousInput = () => {

  const [ inputValue, setInputValue ] = useState<string | null>('');

  const refInputPreviousValue = useRef<string>('');


  const onInputValueChange = (evt: ChangeEvent<HTMLInputElement>) => {
    const element = evt.target;
    setInputValue(element.value);
  }

  useEffect(() => {
    refInputPreviousValue.current = String(inputValue);
  }, [inputValue]);

  return <div className={styles.container}>
    <Typography variant="Phrase">PreviousInput</Typography>
    <Input id="input-1" name="input1" variant="outlined" width={200} isNotRunDebounce={true} value={inputValue} onChange={onInputValueChange} />
    <b>Предыдущее значение: {refInputPreviousValue.current}</b>
  </div>
}