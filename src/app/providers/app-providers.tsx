import {Provider} from 'react-redux';
import {store} from '../store';
import {type ReactElement, type FunctionComponent, useState} from 'react';
import {ThemeProvider} from '@dbykov-ui-kit/core/styles';
import {IconProvider} from '@dbykov-ui-kit/icon';
import {darkTheme, iconConfig} from 'shared/config';
import {AuthContext } from 'features/auth-routing';
import {getDataFromLocalStorage} from 'shared/lib/local-storage';


type AppProvidersProps = {
  children: ReactElement
}


export const AppProviders: FunctionComponent<AppProvidersProps> = ({children}: AppProvidersProps) => {

  const token = getDataFromLocalStorage('user');
  const [ user, setUser ] = useState<string | null>(typeof token === 'string' ? token : null);

  return <AuthContext.Provider value={{user, setUser}}><Provider store={store}>
    <ThemeProvider value={darkTheme}>
      <IconProvider value={iconConfig}>
        {children}
      </IconProvider>
    </ThemeProvider>
  </Provider></AuthContext.Provider>
}
