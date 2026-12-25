import {baseApi} from 'shared/api/base-api.ts';
import type {OmitTypeClass} from 'shared/api/contracts';
import {userMapping} from 'entities/user/api/mapping/user-mapping.ts';


export const userApi = baseApi.injectEndpoints({
  endpoints: (build) =>({
    getUserProfile: build.query<string, void>({
      query:() => 'users/me',
      transformResponse: (response: OmitTypeClass) => userMapping(response)
    })
  })
})

export const { useGetUserProfileQuery } = userApi;