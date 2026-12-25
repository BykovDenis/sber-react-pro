import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

export const baseTasksApi = createApi({
  reducerPath: 'tasks',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com'}),
  tagTypes: ['Tasks'],
  endpoints: () => ({})
});