import './App.css';
import type {FunctionComponent} from 'react';
import {Routes} from 'app/router/routes.tsx';
import { ToastContainer } from 'react-toastify';

const App: FunctionComponent = () => {

  return (<>
    <Routes />
    <ToastContainer theme="dark" />
  </>);
}

export default App;
