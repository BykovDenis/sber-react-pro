import {type FunctionComponent } from 'react';
import FlexContainer from '@dbykov-ui-kit/core/flex-container';
import Typography from '@dbykov-ui-kit/core/typography';
import {type ITheme, useTheme} from '@dbykov-ui-kit/core/styles';
import {useGetUserProfileQuery} from 'entities/user/api/user-api.ts';
import Button from '@dbykov-ui-kit/core/button';
import {useNavigate} from 'react-router';
import RoutePath from 'shared/enums/route-path.ts';
import { useAuth} from 'features/auth-routing';
import {userLogout} from 'features/auth-routing/model/user-logout.ts';

export const ProfilePage: FunctionComponent = () => {

  const theme: ITheme = useTheme();
  const { data: userName } = useGetUserProfileQuery();
  const navigate = useNavigate();
  const auth = useAuth();

  const onUserLogoutBtnClick = () => {
    userLogout(auth);
    navigate(RoutePath.LOGIN);
  }

  return <FlexContainer flexDirection="column" alignItems="center" gap={20}>
    <Typography color={theme.palette.secondary.main} variant="H1">Профиль пользователя</Typography>
    <FlexContainer justifyContent="center" alignItems="center">
      <Typography color={theme.palette.secondary.main} variant="Phrase">User name</Typography>
      <Typography color={theme.palette.secondary.main} variant="Phrase">{userName}</Typography>
    </FlexContainer>
    <FlexContainer justifyContent="center">
      <Button onClick={onUserLogoutBtnClick}>Выйти</Button>
    </FlexContainer>
  </FlexContainer>
}