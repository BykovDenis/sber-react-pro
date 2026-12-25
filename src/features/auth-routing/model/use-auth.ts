import { removeDataFromLocalStorage, setDataToLocalStorage} from 'shared/lib/local-storage';
import type {UserAuthProps} from 'features/auth-routing/model/types/user-auth-props.ts';
import {useContext } from 'react';
import {AuthContext} from 'features/auth-routing';
import {useDispatch} from 'react-redux';
import {baseApi} from 'shared/api/base-api.ts';

export const useAuth = () : UserAuthProps => {

  const dispatch = useDispatch();
  const auth: UserAuthProps = useContext(AuthContext);

  const onUserSetToLocalStorage = (user: string) => {
    auth.setUser(user);
    setDataToLocalStorage('user', user)
  }

  const onUserRemoveFromLocalStorage = () => {
    removeDataFromLocalStorage('user');
    auth.setUser('');
    dispatch(baseApi.util.resetApiState());
  }

  return {
    user: typeof auth.user === 'string' ? auth.user : null,
    setUser: onUserSetToLocalStorage,
    removeUser: onUserRemoveFromLocalStorage
  }
}