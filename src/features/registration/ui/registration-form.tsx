import {type FunctionComponent, memo,} from 'react';
import {Dialog} from 'shared/ui/Dialog';
import Typography from '@dbykov-ui-kit/core/typography';
import FlexContainer from '@dbykov-ui-kit/core/flex-container';
import List from '@dbykov-ui-kit/core/list';
import ListItem from '@dbykov-ui-kit/core/list-item';
import Label from '@dbykov-ui-kit/core/label';
import Input from '@dbykov-ui-kit/core/input';
import GridContainer from '@dbykov-ui-kit/core/grid-container';
import Button from '@dbykov-ui-kit/core/button';
import styles from './index.module.css';
import {type SubmitHandler, useForm } from 'react-hook-form';
import {type RegistrationFormValues, registrationSchema} from '../model/registration-form-values';
import {zodResolver} from '@hookform/resolvers/zod';
import {SocialLinks} from './social-links.tsx';
import {getInputProps} from 'shared/lib/get-input-props.ts';


type RegistrationFormProps = {
  isOpen: boolean,
  onSuccess: (activeForm:  'registration' | 'subscription') => void;
}

export const RegistrationForm: FunctionComponent<RegistrationFormProps> = memo(function RegistrationForm(props: RegistrationFormProps) {

  const {
    register,
    handleSubmit,
    control,
    formState: {errors, isValid, isDirty},
  } = useForm<RegistrationFormValues>({
    mode: 'onChange',
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      passwordConfirm: '',
      socialLinks: [{ name: '', link: '' }]
    }
  })


  const onRegistrationFormSubmit: SubmitHandler<RegistrationFormValues> = (data: RegistrationFormValues) => {
    console.log(data);
    props.onSuccess('subscription');
  }

  return <Dialog isOpen={props.isOpen} width={600} height={300}>
    <Typography variant="H2">Регистрация</Typography>
    <form onSubmit={handleSubmit(onRegistrationFormSubmit)} method="POST" className={styles.registrationForm}>
      <FlexContainer flexDirection="column" alignItems="center" justifyContent="space-between">
        <List type="list" width="calc(100% - 45px)">
          <ListItem type="text" className={styles.listItem}>
            <GridContainer gridTemplateColumns="120px auto" gap={20}>
              <Label htmlFor="username" justifyContent="flex-start">
                Имя пользователя
              </Label>
              <Input
                id="username"
                variant="outlined"
                error={isDirty && !!errors.username}
                textMessage={errors.username?.message}
                {...getInputProps(register('username'))}
              />
            </GridContainer>
          </ListItem>
          <ListItem type="text" className={styles.listItem}>
            <GridContainer gridTemplateColumns="120px auto" gap={20}>
              <Label htmlFor="email" justifyContent="flex-start">
                Email
              </Label>
              <Input
                id="email"
                variant="outlined"
                error={!!errors.email}
                textMessage={errors.email?.message}
                {...getInputProps(register('email'))}
              />
            </GridContainer>
          </ListItem>
          <ListItem type="text" className={styles.listItem}>
            <GridContainer gridTemplateColumns="120px auto" gap={20}>
              <Label htmlFor="password" justifyContent="flex-start">
                Пароль
              </Label>
              <Input
                type="password"
                id="password"
                variant="outlined"
                error={!!errors.password}
                textMessage={errors.password?.message}
                regExp={/[а-яё]/gi}
                {...getInputProps(register('password', { deps: 'passwordConfirm' }))}
              />
            </GridContainer>
          </ListItem>
          <ListItem type="text" className={styles.listItem}>
            <GridContainer gridTemplateColumns="150px auto" gap={20}>
              <Label htmlFor="password-confirm" justifyContent="flex-start" flexWrap="wrap">
                Подтверждение пароля
              </Label>
              <Input
                type="password"
                id="password-confirm"
                variant="outlined"
                error={!!errors.passwordConfirm}
                textMessage={errors.passwordConfirm?.message}
                regExp={/[а-яё]/gi}
                {...getInputProps(register('passwordConfirm'))}
              />
            </GridContainer>
          </ListItem>
          <ListItem type="text" className={styles.listItem}>
            <GridContainer gridTemplateColumns="150px auto" gap={20}>
              <Label justifyContent="flex-start" flexWrap="wrap">
                Социальные сети
              </Label>
              <SocialLinks control={control} register={register} />
            </GridContainer>
          </ListItem>
        </List>
        <Button disabled={!isDirty || !isValid} type="submit">Зарегистрироваться</Button>
      </FlexContainer>
    </form>
  </Dialog>
});