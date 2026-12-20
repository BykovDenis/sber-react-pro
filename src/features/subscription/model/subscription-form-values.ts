import {z} from 'zod';


export const subscriptionSchema = z.object({
  email: z.email('Некорректный email'),
})

export type SubscriptionFormValues = z.infer<typeof subscriptionSchema>  ;