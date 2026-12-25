import type {AuthDto} from 'shared/api/contracts';
import type {loginFormsValues} from '../../model/types/login-forms-values';

export function loginMapping(data: AuthDto): loginFormsValues {
  return {
    email: data.email || '',
    password: data.password || ''
  }
}