import type {OmitTypeClass} from 'shared/api/contracts';

export function userMapping(data: OmitTypeClass): string {
  return data.name
}