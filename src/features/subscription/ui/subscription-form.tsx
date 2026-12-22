import {type FunctionComponent, memo, useActionState} from 'react';
import Typography from '@dbykov-ui-kit/core/typography';
import {Dialog} from 'shared/ui/Dialog';
import FlexContainer from '@dbykov-ui-kit/core/flex-container';
import List from '@dbykov-ui-kit/core/list';
import ListItem from '@dbykov-ui-kit/core/list-item';
import styles from './index.module.css';
import GridContainer from '@dbykov-ui-kit/core/grid-container';
import Label from '@dbykov-ui-kit/core/label';
import Input from '@dbykov-ui-kit/core/input';
import {useForm} from 'react-hook-form';
import {getInputProps} from 'shared/lib/get-input-props.ts';
import Button from '@dbykov-ui-kit/core/button';
import {type SubscriptionFormValues, subscriptionSchema} from '../model/subscription-form-values.ts';
import {zodResolver} from '@hookform/resolvers/zod';
import Icon from '@dbykov-ui-kit/icon';

type SubscriptionFormProps = {
  isOpen: boolean;
  onSuccess: (activeForm: 'registration' | 'subscription') => void;
}

export const SubscriptionForm: FunctionComponent<SubscriptionFormProps> = memo(function SubscriptionForm(props: SubscriptionFormProps) {

  const {
    register,
    formState: {errors, isValid, isDirty}
  } = useForm<SubscriptionFormValues>({
    mode: 'onChange',
    resolver: zodResolver(subscriptionSchema),
    defaultValues: {
      email: '',
    }
  });

  const onActiveFormVisibleChange = () => {
    props.onSuccess('registration');
  }

  const subscriptionAction = async  (prevState: { step: number; email: string }, formData: FormData) => {
    if (prevState.step === 1) {
      return {
        step: 2,
        email: String(formData.get('email') ?? ''),
      };
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { ...prevState, step: 3 };
  }

  const [state, formAction, isPending] = useActionState(
    subscriptionAction,
    {step: 1, email: ''}
  )

  return <Dialog isOpen={props.isOpen} width={600} height={300}>
    <Typography variant="H2">Подписка</Typography>
    <form method="POST" className={styles.subscriptionForm} action={formAction}>
      <FlexContainer flexDirection="column" alignItems="center" justifyContent="space-between">
        <List type="list" width="calc(100% - 45px)">
          {state.step === 1 && <><ListItem type="text" className={styles.listItem}>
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
                  <Button disabled={!isDirty || !isValid} type="submit">Далее <Icon
                      name="ic-24-chevron-right"/></Button>
              </ListItem></>}
          {state.step === 2 && (<>
              <ListItem type="text" className={styles.listItem}>
                <Typography variant="Phrase">{state.email}</Typography>
              </ListItem>
              <ListItem type="text" className={styles.listItem}>
                <Button disabled={!isDirty || !isValid || isPending} type="submit">Подтверждение подписки <Icon
                  name="ic-24-chevron-right"/></Button>
              </ListItem></>
          )}
          {state.step === 3 && (
            <>
              <ListItem type="text" className={styles.listItem}>
                <Typography variant="Phrase">
                  Вы успешно подписались!
                </Typography>
              </ListItem>
              <ListItem type="text" className={styles.listItem}>
                <Button type="button" onClick={onActiveFormVisibleChange}>
                  Закрыть
                </Button>
              </ListItem>
            </>
          )}
          {isPending && <strong>loading...</strong>}
        </List>
      </FlexContainer>
    </form>
  </Dialog>
});