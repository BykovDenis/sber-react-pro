import {z} from 'zod';

export const AuthAccessData = z.object({
  accessToken: z.object({})
})