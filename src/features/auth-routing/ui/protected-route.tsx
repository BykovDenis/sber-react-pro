import {Navigate, Outlet} from 'react-router';
import {useAuth} from 'features/auth-routing';


export const ProtectedRoute = ()=>{
  const auth = useAuth();
  return auth.user ? <Outlet /> : <Navigate to="/login" replace />
}