import {createContext} from 'react';
import type {UserAuthProps} from 'features/auth-routing/model/types/user-auth-props.ts';


export const AuthContext = createContext<UserAuthProps>({
  user: '',
  setUser: () => null,
});