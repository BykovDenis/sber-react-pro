import GridContainer from '@dbykov-ui-kit/core/grid-container';
import {Link, useNavigate} from 'react-router';
import RoutePath from 'shared/enums/route-path.ts';
import { useAuth} from 'features/auth-routing';
import {userLogout} from 'features/auth-routing/model/user-logout.ts';
import styles from './index.module.css'

export const MainMenu = () => {

  const navigate = useNavigate();

  const auth = useAuth();

  const onUserLogoutBtnClick = () => {
    userLogout(auth);
    navigate(RoutePath.LOGIN);
  }

  return <GridContainer gridTemplateColumns={auth.user ? 'repeat(4, 60px)' : 'repeat(2, 60px)'} justifyContent="center">
    <Link to={RoutePath.PUBLIC}>Public</Link>
    {auth.user ? <>
      <Link to={RoutePath.PROFILE}>Profile</Link>
      <Link to={RoutePath.TASKS}>Tasks</Link>
      <button className={styles.button} onClick={onUserLogoutBtnClick}
      >Log out</button>
    </> : <Link to={RoutePath.LOGIN}>Log in</Link>}
  </GridContainer>
}