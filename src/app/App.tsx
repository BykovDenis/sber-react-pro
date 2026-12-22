import './App.css';
import {TaskPage} from 'pages/task-page/ui/TaskPage.tsx';
import {RegistrationForm} from 'features/registration';
import {SubscriptionForm} from 'features/subscription';
import {useCallback, useState} from 'react';

const App: React.FunctionComponent = () => {

  const [activeForm, setActiveForm] = useState<
    'registration' | 'subscription' | null
  >('registration');

  const onActiveFormVisibleChange = useCallback((activeForm:  'registration' | 'subscription') => setActiveForm(activeForm) ,[])

  return (<>
    <TaskPage />
    {activeForm === 'registration' && <RegistrationForm isOpen={true} onSuccess={onActiveFormVisibleChange} />}
    {activeForm === 'subscription' && <SubscriptionForm isOpen={true} onSuccess={onActiveFormVisibleChange} />}
  </>);
}

export default App;
