import * as z from 'zod'

export const registrationSchema = z.object({
  username: z.string().trim().min(1, 'Не заполнено имя пользователя'),
  email: z.email('Некорректный email'),
  password: z.string().min(6, 'Некорректный пароль'),
  passwordConfirm: z.string()
   .min(6,'Некорректное подтверждение пароля'),
  socialLinks: z.array(z.object({ name: z.string(), link: z.url('Некорректный URL') })),
}).refine((data) => data.password === data.passwordConfirm, {
  message: 'Пароли не совпадают',
  path: ['passwordConfirm'],
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>