import FlexContainer from '@dbykov-ui-kit/core/flex-container';
import Typography from '@dbykov-ui-kit/core/typography';
import {LoginForm} from 'features/login';
import {useAuth} from 'features/auth-routing';

export const LoginPage = () => {
  const {setUser} = useAuth();

  return <FlexContainer>
    <Typography variant="H1">Login Page</Typography>
    <LoginForm onSuccess={setUser} />
  </FlexContainer>
}
