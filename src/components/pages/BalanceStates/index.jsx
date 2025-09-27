import { useEffect, useState } from 'react';
import { NavLink, Outlet, MemoryRouter } from 'react-router-dom';
import { FaCreditCard, FaWallet, FaMinusCircle } from 'react-icons/fa';
import { TbWalletOff } from 'react-icons/tb';
import { Formatter } from '../../CurrencyFormatter';

import './balancestate.css';
import LineGraphic from '../../LineGraphic';

const BalanceState = () => {
  const [actual, setActual] = useState('all');
  const [now, setNow] = useState('.primeira');
  const [balance, setBalance] = useState(Number);
  const [used, setUsed] = useState(Number);
  const [invested, setInvested] = useState(Number);
  const [spent, setSpent] = useState(Number);
  let render;

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('dataBase'));
    const dateAll = data ? data : [];

    const balance = dateAll
      .filter((item) => item.category === 'deposited')
      .reduce((sum, item) => sum + Number(item?.value), 0);
    const used = dateAll
      .filter((item) => item.category === 'used')
      .reduce((sum, item) => sum + Number(item?.value), 0);
    const invested = dateAll
      .filter((item) => item.category === 'invested')
      .reduce((sum, item) => sum + Number(item?.value), 0);
    const spent = dateAll
      .filter((item) => item.category === 'spent')
      .reduce((sum, item) => sum + Number(item?.value), 0);

    setBalance(balance);
    setUsed(used);
    setInvested(invested);
    setSpent(spent);
  }, []);
  const datasets = [
    {
      label: 'Balance',
      data: [65, 59, 80, 81, 56, 55],
      borderColor: 'rgb(75, 192, 192)', // Verde
      backgroundColor: 'rgb(75, 192, 192)',
    },
    {
      label: 'Used',
      data: [28, 48, 40, 19, 86, 27],
      borderColor: 'rgb(255, 99, 132)', // Vermelho
      backgroundColor: 'rgb(255, 99, 132)',
    },
    {
      label: 'Investment',
      data: [0, 3, 6, 10, 40, 74, 80, 19, 86, 95],
      borderColor: '#32af00', // Vermelho
      backgroundColor: '#32af00',
    },
    {
      label: 'Expenses',
      data: [90, 50, 70, 40, 60, 20, 10, 10, 5, 5],
      borderColor: '#afac00', // Vermelho
      backgroundColor: '#afac00',
    },
  ];

  useEffect(() => {
    console.log(datasets);
    getGraphic(now);
    console.log(now);
  }, []);
  function getGraphic(index) {
    console.log(index, 'now');
    const show = window.document.querySelector('.primeiro');
    show.classList.remove('hidden');
    console.log(show.classList);
  }

  function curentGraphic(e) {
    const element = e.currentTarget;
    let count;

    setActual(element.id);
    console.log(e.currentTarget.id);
    switch (actual) {
      case 'all':
        setActual(element.id);
        setNow('.primeiro');
        return;
      case 'balance':
        setActual(element.id);
        setNow('.segundo');
        return;

      case 'investment':
        setActual(element.id);
        setNow('.terceiro');
        return;

      case 'expenses':
        setActual(element.id);
        setNow('.quarto');
        return;

      case 'used':
        setActual(element.id);
        setNow('.quinto');
        return;
    }
  }

  return (
    <div className="balance-state">
      <h1>Card</h1>
      <section>
        <article className="cards-balance">
          <div className="balance">
            <h4 className="usd">
              USD <span>Balance</span>
            </h4>
            <h3>
              {Formatter.format(balance)} <FaWallet />
            </h3>
          </div>
          <div className="used">
            <h4 className="usd">
              USD <span>Used</span>
            </h4>
            <h3>
              {Formatter.format(used)} <TbWalletOff />
            </h3>
          </div>
        </article>
      </section>
      <section className="graphics">
        <nav className="navigate-bar">
          <ul>
            <li
              id="all"
              onClick={curentGraphic}
              className={actual === 'all' ? 'active' : ''}
            >
              All
            </li>
            <li
              onClick={curentGraphic}
              id="balance"
              className={actual === 'balance' ? 'active' : ''}
            >
              Balance
            </li>
            <li
              onClick={curentGraphic}
              id="used"
              className={actual === 'used' ? 'active' : ''}
            >
              Used
            </li>
            <li
              onClick={curentGraphic}
              id="expenses"
              className={actual === 'expenses' ? 'active' : ''}
            >
              Expenses
            </li>
            <li
              onClick={curentGraphic}
              id="investmet"
              className={actual === 'investmet' ? 'active' : ''}
            >
              Investment
            </li>
          </ul>
        </nav>
        <section className="all-graphics">
          <span className="hidden primeiro">
            <LineGraphic className="graph" datasets={datasets} />
            {/* <LineGraphic className="graph" dataset={datasets} />
            <LineGraphic className="graph" dataset={datasets} />
            <LineGraphic className="graph" dataset={datasets} />
            <LineGraphic className="graph" dataset={datasets} /> */}
          </span>
          <span className="hidden segundo">2</span>
          <span className="hidden terceiro">3</span>
          <span className="hidden quarto">4</span>
          <span className="hidden quinto">5</span>
        </section>
        <Outlet />
      </section>
    </div>
  );
};

export default BalanceState;
