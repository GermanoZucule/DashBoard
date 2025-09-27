import { Link, redirect, useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import './login.css';

//

const Login = () => {
  const [userEmail, setUserEmail] = useState('');
  const [userPassWord, setUserPassWord] = useState('');
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate();
  let usuarios = JSON.parse(localStorage.getItem('Users')) || [];
  const actualuser = JSON.parse(localStorage.getItem('User'));
  let loged = !actualuser ? '' : actualuser;

  let password;
  console.log(loged);

  function Autheticar() {
    if (loged) {
      navigate(`/dashboard/${actualuser?.id}`, { replace: true });
    }
  }

  useEffect(() => {
    Autheticar();
  }, []);

  // const usuarios = {
  //   id: nanoid(),
  //   Email: 'djimbitoman@gmail.com',
  //   PassWord: 1234,
  // };
  const hadleSubmit = (e) => {
    alert('entrei');
    e.preventDefault();

    for (let user of usuarios) {
      user?.Email === userEmail && user?.PassWord === userPassWord
        ? ((loged = {
            id: user?.userUid,
            name: user?.useName,
            email: user?.Email,
          }),
          (password = user?.PassWord),
          alert('user valido'))
        : alert('user invalido');
      // console.log(user.userUid, user.useName, user.Email, user.PassWord);
    }

    if (userEmail && userPassWord) {
      loged?.email === userEmail && password === userPassWord
        ? (toast.success('Login realizado com sucesso'),
          alert('loged'),
          localStorage.removeItem('User'),
          localStorage.setItem('User', JSON.stringify(loged)),
          navigate(`/dashboard/${loged?.id}`, { replace: true }))
        : (console.log('Não foi possível realizar o Login'),
          toast.error('Não foi possível realizar o Login'),
          alert('erro ao realizar o login'));
    }
    // const usuario = { id: nanoid(), Email: userEmail, PassWord: userPassWord };
    // localStorage.setItem('User', JSON.stringify(usuario));
    setUserEmail('');
    setUserPassWord('');
  };

  return (
    <div className="login-page">
      <section className="left-sidebar">
        <img src="./welcome.svg" alt="ft" />
        <h1>
          Wellcome! <span>to</span> login
        </h1>
      </section>
      <section className="rigth-sidebar">
        <h1>Login</h1>
        <form onSubmit={hadleSubmit}>
          <label className="login-label" htmlFor="email">
            E-mail
          </label>
          <div className="login-input">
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
          <label className="login-label" htmlFor="password">
            Pass-word
          </label>

          <div className="login-input">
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
          <div className="remide-ad-password">
            <div className="remide">
              <input type="checkbox" id="lembre" name="lembre" />
              <label htmlFor="lembre">Remide-me</label>
            </div>
            <a className="forgetpassword" href="h">
              Forget-Password
            </a>
          </div>
          <div className="button-login">
            <button className="login-email-password">Login</button>
            <button className="login-google">
              <FcGoogle />
              Google
            </button>
          </div>

          <p className="creat-acount">
            I haven´t Acount: <Link to="/signup">Create Acount</Link>
          </p>
        </form>
      </section>
    </div>
  );
};

export default Login;
