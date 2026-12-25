import {BrowserRouter, Navigate, Route, Routes as ReactRouter} from 'react-router';
import {TaskPage} from 'pages/task-page';
import {PublicPage} from 'pages/public-page';
import {ProfilePage} from 'pages/profile-page';
import {ProtectedRoute} from 'features/auth-routing/ui/protected-route.tsx';
import {MainMenu} from 'widgets/main-menu/ui/main-menu.tsx';
import RoutePath from 'shared/enums/route-path.ts';
import {LoginPage} from 'pages/login-page';


export const Routes = () => {
  return <BrowserRouter>
    <MainMenu />
    <ReactRouter>
      <Route path="*" element={<Navigate to={RoutePath.PUBLIC} replace />} />
      <Route path={RoutePath.PUBLIC} element={<PublicPage/>}/>
      <Route path={RoutePath.LOGIN} element={<LoginPage />}/>
      <Route element={<ProtectedRoute/>}>
        <Route path={RoutePath.TASKS} element={<TaskPage/>}/>
        <Route path={RoutePath.PROFILE} element={<ProfilePage/>}/>
      </Route>
    </ReactRouter>
  </BrowserRouter>
}