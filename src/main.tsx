import { StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from 'app/App'
import 'reseter.css';
import {AppProviders} from 'app/providers/app-providers.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <App/>
    </AppProviders>
  </StrictMode>,
)
