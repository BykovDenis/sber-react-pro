import FlexContainer from '@dbykov-ui-kit/core/flex-container';
import Typography from '@dbykov-ui-kit/core/typography';
import ListItem from '@dbykov-ui-kit/core/list-item';
import styles from './index.module.css';
import GridContainer from '@dbykov-ui-kit/core/grid-container';
import Label from '@dbykov-ui-kit/core/label';
import Input from '@dbykov-ui-kit/core/input';
import {getInputProps} from 'shared/lib/get-input-props.ts';
import List from '@dbykov-ui-kit/core/list';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {loginSchema} from 'features/login/model/types/login-forms-values.ts';
import {useAuthLoginMutation} from 'features/login/api/login-api.ts';
import {type FunctionComponent} from 'react';
import Button from '@dbykov-ui-kit/core/button';
import type {AuthDto} from 'shared/api/contracts';
import {useNavigate} from 'react-router';
import {toast} from 'react-toastify';
import RoutePath from 'shared/enums/route-path.ts';
import {isApiError} from 'shared/lib/is-api-exception.ts';

type LoginFormProps = {
  onSuccess: (token: string) => void;
};

export const LoginForm: FunctionComponent<LoginFormProps> = ({onSuccess}) => {

  const [login] = useAuthLoginMutation();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: {errors, isValid, isDirty, isSubmitting},
  } = useForm({
    mode: 'onChange',
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onFormSubmit = async (credentials: AuthDto) => {
    try {
      const token = await login(credentials).unwrap();
      onSuccess(token);
      navigate(RoutePath.PROFILE);
    } catch (error) {
      const message = isApiError(error) ? error.data.message.join(' ') : '';
      toast.error(message || 'Не удалось войти. Попробуйте ещё раз.');
    }

  }

  return <FlexContainer flexDirection="column" alignItems="center" outline="1px solid var(--text)" width="60%"
                        margin="20px auto" padding="10px;">
    <Typography variant="H2">Login Form</Typography>
    <form onSubmit={handleSubmit(onFormSubmit)} method="POST" className={styles.registrationForm}>
      <FlexContainer flexDirection="column" alignItems="center" justifyContent="space-between">
        <List type="list" width="calc(100% - 45px)">
          <ListItem type="text" className={styles.listItem}>
            <GridContainer gridTemplateColumns="120px auto" gap={20}>
              <Label htmlFor="username" justifyContent="flex-start">
                Email
              </Label>
              <Input
                id="email"
                variant="outlined"
                error={isDirty && !!errors.email}
                textMessage={errors?.email?.message}
                disabled={isSubmitting}
                {...getInputProps(register('email'))}
              />
            </GridContainer>
          </ListItem>
          <ListItem type="text" className={styles.listItem}>
            <GridContainer gridTemplateColumns="120px auto" gap={20}>
              <Label htmlFor="username" justifyContent="flex-start">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                variant="outlined"
                error={isDirty && !!errors.password}
                textMessage={errors?.password?.message}
                disabled={isSubmitting}
                {...getInputProps(register('password'))}
              />
            </GridContainer>
          </ListItem>
          <ListItem type="text" className={styles.listItem}>
            <Button type="submit" disabled={!isDirty || !isValid || isSubmitting}>Войти</Button>
          </ListItem>
        </List>
      </FlexContainer>
    </form>
  </FlexContainer>
}
