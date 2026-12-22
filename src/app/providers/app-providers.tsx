import { Provider } from 'react-redux';
import { store } from '../store';
import type {ReactElement, FunctionComponent} from 'react';
import { ThemeProvider } from '@dbykov-ui-kit/core/styles';
import { IconProvider } from '@dbykov-ui-kit/icon';
import { darkTheme, iconConfig } from 'shared/config';


type AppProvidersProps = {
  children: ReactElement
}


export const AppProviders: FunctionComponent<AppProvidersProps> = ({ children }: AppProvidersProps) =>{
  return <Provider store={store}>
    <ThemeProvider value={darkTheme}>
      <IconProvider value={iconConfig}>
        {children}
      </IconProvider>
    </ThemeProvider>
  </Provider>
}
