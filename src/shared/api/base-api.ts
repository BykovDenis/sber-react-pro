import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {getDataFromLocalStorage} from 'shared/lib/local-storage';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.v2.react-learning.ru',
    prepareHeaders: (headers) => {
      const token = getDataFromLocalStorage('user');

      if (typeof token === 'string' && token) {
        headers.set('Authorization', token);
      }

      return headers;
    }
  }),
  tagTypes: [],
  endpoints: () => ({}),
});