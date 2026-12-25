import { baseApi } from 'shared/api/base-api';
import type {AuthDto, AuthResponseDto} from 'shared/api/contracts';
import {authResponseMapping} from 'features/login/api/mapping/auth-response-mapping.ts';


export const loginApi = baseApi.injectEndpoints({
  endpoints: (build) =>({
    authLogin: build.mutation<string, AuthDto>({
      query: (credentials: AuthDto) => ({
        url: '/auth/login',
        method:'POST',
        body: credentials
      }),
      transformResponse: (response: AuthResponseDto) => authResponseMapping(response)
    })
  })
})
export const { useAuthLoginMutation } = loginApi;
