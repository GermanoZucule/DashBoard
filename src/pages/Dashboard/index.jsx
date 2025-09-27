import { useState, useEffect } from 'react';
import { useNavigate, Outlet, Link } from 'react-router-dom';
import Perfilpicture from '../../assets/perfilpicture.svg';

import './dashboard.css';

//

const Dashboard = () => {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const navigate = useNavigate();
  let userLoged = [];

  function Logout() {
    localStorage.removeItem('User');
    navigate('/', { replace: true });
  }

  useEffect(() => {
    userLoged = JSON.parse(localStorage.getItem('User'));
    setUserName(userLoged.name);
    setUserEmail(userLoged.email);
  }, []);
  return (
    <>
      <div className="query">
        <h1>It is not yet available for this screen size.</h1>
        <h2>You can use computer mode.</h2>
      </div>
      <div className="dashboard">
        <section className="userinfo-and-navigate">
          <h2>DashBoard</h2>
          <div className="userinfo">
            <img src={Perfilpicture} alt="admin" />
            <h2>{userName}</h2>
          </div>
          <article className="navigate">
            <Link to="/"> Balance states</Link>
            <Link to="registrymov"> Registre Moviment</Link>
            <Link to="listmov"> list Moviment</Link>
            <Link to="maneymov"> passive ad active</Link>
            <Link to="admin"> User Acount</Link>
          </article>
          <button onClick={Logout} className="logout">
            Log Out
          </button>
          <div>
            <div className="loged-email">
              <img src={Perfilpicture} alt="emailpicture" />
              <h3>{userEmail}</h3>
            </div>
          </div>
        </section>
        <section className="pages">
          <Outlet />
        </section>
      </div>
    </>
  );
};

export default Dashboard;
