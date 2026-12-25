import type {UserAuthProps} from 'features/auth-routing/model/types/user-auth-props.ts';

export function userLogout (auth: UserAuthProps)  {
  auth?.removeUser?.();
}
