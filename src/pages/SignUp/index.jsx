import { FcGoogle } from 'react-icons/fc';
import { useState } from 'react';
import { nanoid } from 'nanoid';
import { toast } from 'react-toastify';
import { Link, redirect, useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

import './signup.css';

const SignUp = () => {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPassWord, setUserPassWord] = useState('');
  const navigate = useNavigate();
  const bancoDeUsuario = JSON.parse(localStorage.getItem('Users'));

  // const usuarios = {
  //   userUid: nanoid(),
  //   userName: 'Gevkson',
  //   Email: 'djimbitoman@gmail.com',
  //   PassWord: 1234,
  // };
  const hadleSubmit = (e) => {
    e.preventDefault();
    let usuarios = !bancoDeUsuario ? [] : bancoDeUsuario;

    if (!userName === 'string') toast.error('Verifique o nome de usuario');
    if (userPassWord < 7) {
      toast.error('Você deve digital pelomenos 7 caracteres');
      return;
    }

    if (userEmail && userPassWord && userName) {
      const id = nanoid();
      const usuario = {
        userUid: id,
        useName: userName,
        Email: userEmail,
        PassWord: userPassWord,
        dataBase: [],
      };

      usuarios.push(usuario);
      const created = {
        id: id,
        name: userName,
        email: userEmail,
        dataBase: usuario.dataBase,
      };
      localStorage.setItem('User', JSON.stringify(created));
      localStorage.setItem('Users', JSON.stringify(usuarios));
      toast.success('Creat acount Suscseec Fully');

      const timer = setTimeout(() => {
        navigate(`/dashboard/${created?.id}`, { replace: true });
      }, 5000);

      setUserEmail('');
      setUserPassWord('');
      setUserName('');

      return () => {
        clearTimeout(timer);
      };
    } else {
      toast.error('Não foi possível criar a conta');
    }
  };

  return (
    <div className="signup-page">
      <section className="left-sidebar">
        <img src="./welcome.svg" alt="ft" />
        <h1>
          Wellcome! <span>to</span> SignUp
        </h1>
      </section>
      <section className="rigth-sidebar">
        <h1>Sign Up</h1>
        <form onSubmit={hadleSubmit}>
          <label className="signup-label" htmlFor="email">
            Name
          </label>
          <div className="signup-input">
            <input
              type="text"
              name="name"
              id="name"
              placeholder="User name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
          </div>
          <label className="signup-label" htmlFor="email">
            E-mail
          </label>
          <div className="signup-input">
            <input
              type="email"
              name="email"
              id="email"
              placeholder="e-mail"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              required
            />
          </div>
          <label className="signup-label" htmlFor="password">
            Pass-word
          </label>

          <div className="signup-input">
            <input
              type="passWord"
              name="password"
              id="password"
              placeholder="password"
              value={userPassWord}
              onChange={(e) => setUserPassWord(e.target.value)}
              required
            />
          </div>

          <div className="button-signup">
            <button className="signup-email-password">Creat</button>
            <button className="signup-google">
              <FcGoogle />
              Google
            </button>
          </div>

          <p className="goto-acount">
            I have an acount: <Link to="/">Login</Link>
          </p>
        </form>
      </section>
    </div>
  );
};

export default SignUp;
