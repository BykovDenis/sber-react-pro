import { configureStore } from '@reduxjs/toolkit'
import { loggerMiddleware } from './middlewares/logger';
import {baseTasksApi} from 'shared/api/base-tasks-api.ts';
import { baseApi } from 'shared/api/base-api.ts';

export const store = configureStore({
  reducer: {
    [baseTasksApi.reducerPath]: baseTasksApi.reducer,
    [baseApi.reducerPath]: baseApi.reducer
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(loggerMiddleware, baseTasksApi.middleware, baseApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch