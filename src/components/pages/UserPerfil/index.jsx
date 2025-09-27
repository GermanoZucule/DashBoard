import { FaPen } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import './userperfil.css';
import Perfilpicture from '../../../assets/perfilpicture.svg';
import { FcDataConfiguration } from 'react-icons/fc';
import { IoGlobeOutline } from 'react-icons/io5';

const UserPerfil = ({ user, email }) => {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  useEffect(() => {
    // console.log(user);

    setUserName(user);
  });

  return (
    <div className="perfil-de-usuario">
      <div className="info-div">
        <div>
          <img src={Perfilpicture} alt="" />
          <label htmlFor="file" className="label-edit">
            <FaPen className="edit-img" />
          </label>
        </div>
        <input type="file" name="file" id="file" />
        <div className="user-name-edit">
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="user-name"
          />
          <FaPen className="edit" />
        </div>
        <h3>{email}</h3>
      </div>
      <article className="plus-info">
        <div>
          <FcDataConfiguration size="30px" /> Configurações
        </div>
        <div lang>
          <IoGlobeOutline size="30px" /> Language
        </div>
      </article>
    </div>
  );
};

export default UserPerfil;
