import { configureStore } from '@reduxjs/toolkit'
import { loggerMiddleware } from './middlewares/logger';
import {baseApi} from 'shared/api/base-api.ts';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(loggerMiddleware, baseApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch