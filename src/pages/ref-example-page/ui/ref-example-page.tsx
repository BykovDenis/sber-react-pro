import GridContainer from '@dbykov-ui-kit/core/grid-container';
import {ClickTimer, DebounceLogger, FocusTracker, PreviousInput, WebSocketLogger} from 'features/ref-examples/';

export const RefExamplePage = ()=>{
  return <GridContainer gridTemplateRows="1fr 1fr 1fr 1fr" margin="auto" padding="5px" gap={20}>
    <ClickTimer />
    <PreviousInput />
    <FocusTracker />
    <DebounceLogger />
    <WebSocketLogger />
  </GridContainer>
}