import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';

import Login from '../pages/Login';
import SignUp from '../pages/SignUp';
import Dashboard from '../pages/Dashboard';
import UserPerfil from '../components/pages/UserPerfil';
import ManeyMov from '../components/pages/ManeyMov';
import BalanceState from '../components/pages/BalanceStates';
import RegistryMov from '../components/pages/RegistryMov';
import ListMov from '../components/pages/ListMov';
import ErrorPage from '../components/pages/ErrorPage';

const Routs = () => {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userId, setUserId] = useState('');
  let userLoged = [];

  useEffect(() => {
    userLoged = JSON.parse(localStorage.getItem('User'));
    setUserName(userLoged?.name);
    setUserEmail(userLoged?.email);
    setUserId(userLoged?.id);
  });

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        <Route path={`/dashboard/:userid`} element={<Dashboard />}>
          <Route index element={<BalanceState />} />
          <Route path="registrymov" element={<RegistryMov />} />
          <Route path="Listmov" element={<ListMov />} />
          <Route path="maneymov" element={<ManeyMov />} />
          <Route
            path="admin"
            element={<UserPerfil user={userName} email={userEmail} />}
          />
        </Route>
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </Router>
  );
};

export default Routs;
