import { IoArrowUpCircle, IoArrowDownCircle } from 'react-icons/io5';
import { useState, useEffect } from 'react';
import LineGraphic from '../../LineGraphic';
import { Formatter } from '../../CurrencyFormatter';
import './maneymov.css';
import { FormatRelativeTime } from '../../../utils/FormatDate';
const ManeyMov = () => {
  const [patrimonList, setPatrimonList] = useState([]);
  const [activeValue, setActiveValue] = useState();
  const [passiveValue, setPassiveValue] = useState();
  const [frequently, setFrequently] = useState();
  const [frequentlyPassive, setFrequentlyPassive] = useState();
  const [minor, setMinor] = useState();
  const [minorPassive, setMinorPassive] = useState();
  const [major, setMajor] = useState();
  const [majorPassive, setMajorPassive] = useState();
  const [db, setDb] = useState([]);
  const newList = [];
  // const listActive = [frequently, major, minor];
  // console.log(listActive);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('dataBase'));
    const datemov = data ? data : [];

    const newPatrimonList = datemov.filter((item) => item.isPatrimon);
    const newActivePatrimonList = newPatrimonList.filter(
      (item) => item.patrimonType === 'active'
    );
    const newPassivePatrimonList = newPatrimonList.filter(
      (item) => item.patrimonType === 'passive'
    );
    setPatrimonList(newPatrimonList);

    const activeItem = newPatrimonList
      .filter((item) => item.patrimonType === 'active')
      .reduce((sum, item) => sum + Number(item?.value), 0);
    const passiveItem = newPatrimonList
      .filter((item) => item.patrimonType === 'passive')
      .reduce((sum, item) => sum + Number(item?.value), 0);
    // Checking and get All active states
    // Checking major active
    const hightActive = newActivePatrimonList
      .filter((item) => item.patrimonType === 'active')
      .reduce((maior, item) => {
        return Math.max(maior, item.value);
      }, -Infinity);
    const maxAllItemActive = newActivePatrimonList
      .filter((item) => item.patrimonType === 'active')
      .filter((item) => Number(item.value) === hightActive);
    setMajor(maxAllItemActive[0]);
    // Checking minor active
    const minActive = newActivePatrimonList
      .filter((item) => item.patrimonType === 'active')
      .reduce((minor, item) => {
        return Math.min(minor, item.value);
      }, Infinity);
    const minAllItemActive = newActivePatrimonList
      .filter((item) => item.patrimonType === 'active')
      .filter((item) => Number(item.value) === minActive);

    // console.log(minAllItem[0]);

    setMinor(minAllItemActive[0]);

    // Checking frequently active
    if (newActivePatrimonList) {
      console.log('estou dentro');
      const listNames = newActivePatrimonList.reduce((acc, item) => {
        const name = item.name;
        acc[name] = (acc[name] || 0) + 1;

        // console.log(acc);
        return acc;
      }, {});

      let frequentlyNameActual = '';
      let hightFrequently = 0;

      for (let name in listNames) {
        if (listNames[name] > hightFrequently) {
          hightFrequently = listNames[name];
          frequentlyNameActual = name;
          // console.log(frequentlyNameActual);
        }
      }
      const getted = newActivePatrimonList.filter((item) => {
        // console.log(item.name === frequentlyNameActual && item);
        return item.name === frequentlyNameActual && item;
      });
      // console.log(getted[0]);
      setFrequently(getted[0]);
    }
    // Checking and get All passive states
    // Checking major active
    const hightPassive = newPassivePatrimonList
      .filter((item) => item.patrimonType === 'passive')
      .reduce((maior, item) => {
        return Math.max(maior, item.value);
      }, -Infinity);
    const maxAllItemPassive = newPassivePatrimonList
      .filter((item) => item.patrimonType === 'passive')
      .filter((item) => Number(item.value) === hightPassive);
    // console.log;
    setMajorPassive(maxAllItemPassive[0]);
    // Checking minor active
    const minPassive = newPassivePatrimonList
      .filter((item) => item.patrimonType === 'passive')
      .reduce((minor, item) => {
        return Math.min(minor, item.value);
      }, Infinity);
    const minAllItemPassive = newPassivePatrimonList
      .filter((item) => item.patrimonType === 'passive')
      .filter((item) => Number(item.value) === minPassive);

    // console.log(minAllItem[0]);

    setMinorPassive(minAllItemPassive[0]);

    // Checking frequently active
    if (newPassivePatrimonList) {
      console.log('estou dentro');
      const listNames = newPassivePatrimonList.reduce((acc, item) => {
        const name = item.name;
        acc[name] = (acc[name] || 0) + 1;

        // console.log(acc);
        return acc;
      }, {});

      let frequentlyNameActualPassive = '';
      let hightFrequentlyPassive = 0;

      for (let name in listNames) {
        if (listNames[name] > hightFrequentlyPassive) {
          hightFrequentlyPassive = listNames[name];
          frequentlyNameActualPassive = name;
          // console.log(frequentlyNameActual);
        }
      }
      const gettedPassive = newPassivePatrimonList.filter((item) => {
        // console.log(item.name === frequentlyNameActual && item);
        return item.name === frequentlyNameActualPassive && item;
      });
      // console.log(getted[0]);
      setFrequentlyPassive(gettedPassive[0]);
    }
    // console.log(minActive);
    setPatrimonList(newPatrimonList);
    setPassiveValue(passiveItem);
    setActiveValue(activeItem);
  }, []);

  useEffect(() => {}, []);

  // const checkISPatrimon = (date) => {
  //   console.log('ptr');
  //   console.log(date);

  //   for (let ptr of date) {
  //     console.log(ptr.isPatrimon);
  //     ptr.isPatrimon ? newList.push(ptr) : '';
  //   }
  //   console.log(newList);
  //   getActiveAndPassive();
  // };

  // const getActiveAndPassive = () => {
  //   let totalActive = [];
  //   let totalPassive = 0;
  //   for (let vactive of newList) {
  //     console.log(vactive.patrimonType);

  //     const newActiveItems = newList.filter((vactive) => {
  //       vactive.patrimonType === 'active' &&
  //         totalActive.some((item) => {
  //           item.type === vactive.type;
  //         });
  //     });

  //     if (newActiveItems.length > 0) {
  //       console.log('validado');
  //       totalActive.push((prevTotalActive) => [
  //         ...prevTotalActive,
  //         ...newActiveItems,
  //       ]);
  //     }
  //   }
  //   for (let vpassive of newList) {
  //     vpassive.patrimonType === 'passive'
  //       ? (totalPassive = totalPassive + Number(vpassive?.value))
  //       : '';
  //     // console.log(totalActive);
  //   }
  //   console.log(totalActive);
  //   // setActiveValue(totalActive);
  //   setPassiveValue(totalPassive);
  // };
  const activeDatasets = [
    {
      label: 'Ativos',
      data: [65, 59, 80, 81, 56, 55],
      borderColor: 'rgb(75, 192, 192)', // Verde
      backgroundColor: 'rgb(75, 192, 192)',
    },
  ];
  const PassiveDatasets = [
    {
      label: 'Passivos',
      data: [28, 48, 40, 19, 86, 27],
      borderColor: 'rgb(255, 99, 132)', // Vermelho
      backgroundColor: 'rgb(255, 99, 132)',
    },
  ];
  return (
    <div className="maneymov">
      <h1 className="patrimon">
        Liquid Patrimon:{' '}
        <span className="up-color">
          {Formatter.format(activeValue + passiveValue)}
        </span>
      </h1>
      <article className="cards-states">
        <div className="active">
          <p className="usd">USD</p>
          <h3 className="up-color">
            {Formatter.format(activeValue)} <IoArrowUpCircle />
          </h3>
        </div>
        <div className="passive">
          <p className="usd">USD</p>
          <h3 className="down-color">
            {Formatter.format(passiveValue)} <IoArrowDownCircle />
          </h3>
        </div>
      </article>
      <article className="graphic-states">
        <span className="hidden primeiro">
          <LineGraphic className="graph" datasets={activeDatasets} />
          <LineGraphic className="graph" datasets={PassiveDatasets} />
        </span>
      </article>
      <article className="active-atection">
        <h2>Active</h2>
        <div className="table">
          {frequently || major || minor ? (
            <table>
              <thead>
                <tr>
                  <th>Return</th>
                  <th>Name</th>
                  <th>type</th>
                  <th>Date</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frequetly</td>
                  <td>{frequently?.name}</td>
                  <td>{frequently?.type}</td>
                  <td>{FormatRelativeTime(frequently?.date)}</td>
                  <td className="up-color">
                    {Formatter.format(frequently?.value)}
                  </td>
                </tr>
                <tr>
                  <td>Higth return</td>
                  <td>{major?.name}</td>
                  <td>{major?.type}</td>
                  <td>{FormatRelativeTime(major?.date)}</td>
                  <td className="up-color">{Formatter.format(major?.value)}</td>
                </tr>
                <tr>
                  <td>Minor return</td>
                  <td>{minor?.name}</td>
                  <td>{minor?.type}</td>
                  <td>{FormatRelativeTime(minor?.date)}</td>
                  <td className="up-color">{Formatter.format(minor?.value)}</td>
                </tr>
              </tbody>
            </table>
          ) : (
            <h5>You have to add actives</h5>
          )}
        </div>
      </article>
      <article className="passive-atection">
        <h2>Passive</h2>
        <div className="table">
          {frequentlyPassive || majorPassive || minorPassive ? (
            <table>
              <thead>
                <tr>
                  <th>Return</th>
                  <th>Name</th>
                  <th>type</th>
                  <th>Date</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frequetly</td>
                  <td>{frequentlyPassive?.name}</td>
                  <td>{frequentlyPassive?.type}</td>
                  <td>{FormatRelativeTime(frequentlyPassive?.date)}</td>
                  <td className="down-color">
                    {Formatter.format(frequentlyPassive?.value)}
                  </td>
                </tr>
                <tr>
                  <td>Higth prejuize</td>
                  <td>{majorPassive?.name}</td>
                  <td>{majorPassive?.type}</td>
                  <td>{FormatRelativeTime(majorPassive?.date)}</td>
                  <td className="down-color">
                    {Formatter.format(majorPassive?.value)}
                  </td>
                </tr>
                <tr>
                  <td>Minimus prejuize</td>
                  <td>{minorPassive?.name}</td>
                  <td>{minorPassive?.type}</td>
                  <td>{FormatRelativeTime(minorPassive?.date)}</td>
                  <td className="down-color">
                    {Formatter.format(minorPassive?.value)}
                  </td>
                </tr>
              </tbody>
            </table>
          ) : (
            <h5>You have to add passives</h5>
          )}
        </div>
      </article>
    </div>
  );
};

export default ManeyMov;
