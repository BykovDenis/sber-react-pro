import type {AuthResponseDto} from 'shared/api/contracts';

export function authResponseMapping (data: AuthResponseDto): string {
  return data.accessToken;
}