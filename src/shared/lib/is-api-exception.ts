import type {ApiException} from 'shared/api/contracts';

export function isApiException(data: unknown): data is ApiException {
  if (typeof data !== 'object' || data === null) {
    return false;
  }
  return 'statusCode' in data && typeof data.statusCode === 'number' &&
    'message' in data && Array.isArray(data.message) && data.message.every(item => typeof item === 'string') && 'error' in data && typeof data.error === 'string';
}

export function isApiError(error: unknown): error is { data: ApiException } {
  return typeof error === 'object' && error !== null &&
    'data' in error && isApiException(error.data);
}
