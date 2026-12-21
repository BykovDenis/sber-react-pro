import {type FunctionComponent, useEffect, useRef} from 'react';
import styles from './index.module.css';
import Typography from '@dbykov-ui-kit/core/typography';

export const WebSocketLogger: FunctionComponent = () =>{

  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    socketRef.current = new WebSocket('wss://echo.websocket.org');

    if (socketRef.current !== null) {
      socketRef.current.onmessage = (event) => {
        console.log(event.data);
      };
    }

    return () => {
      if (socketRef.current !== null) {
        socketRef.current.close();
      }
    }
  }, []);

  return <div className={styles.container}>
    <Typography variant="Phrase">WebSocketLogger</Typography>
  </div>
}