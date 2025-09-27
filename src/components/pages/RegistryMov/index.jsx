import { useState, useEffect } from 'react';
import { FormatRelativeTime } from '../../../utils/FormatDate';
import { Formatter } from '../../CurrencyFormatter';
import './registrymov.css';
const RegistryMov = () => {
  const [name, setName] = useState();
  const [type, setType] = useState();
  const [category, setCategory] = useState();
  const [patrimonCheck, setPatrimonCheck] = useState(false);
  const [quantity, setQuantity] = useState();
  const [db, setDb] = useState([]);
  const newdb = [...db]
    .sort((a, b) => {
      return new Date(b.date) - new Date(a.date);
    })
    .slice(0, 3);
  // newdb;

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('dataBase'));
    const datamov = data ? data : [];
    setDb(datamov);
  }, []);

  const hadleSubmit = (e) => {
    e.preventDefault();
    const element = e.target;
    const patrimonState = element.check.checked;
    // console.log(element.patrimon.value);
    // console.log(element.category.value);
    // console.log(name);
    // console.log(type);
    console.log(element.check.checked);
    const list = {
      name: name,
      type: type,
      date: new Date().toISOString(),
      category: element.category.value,
      isPatrimon: patrimonState,
      patrimonType: patrimonState ? element.patrimon.value : '',
      value: quantity,
    };
    db.push(list);
    localStorage.setItem('dataBase', JSON.stringify(db));
    console.log(db);
    setName('');
    setType('');
    setCategory('');
    setPatrimonCheck(false);
    setQuantity('');
  };
  return (
    <div className="registry-mov">
      <h1>Registry Mov</h1>
      <form className="formulary" onSubmit={hadleSubmit}>
        <div className="inputs">
          <div>
            <label htmlFor="name">Name</label>
            <input
              value={name}
              type="text"
              id="name"
              placeholder="Bussines name"
              required
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="tipo">Type</label>
            <input
              value={type}
              type="text"
              id="tipo"
              placeholder="E-book,Food Name"
              onChange={(e) => setType(e.target.value)}
              required
            />
          </div>
          <div className="category">
            <label htmlFor="category">Category</label>
            <select id="category" required>
              <option value="invested">Investmet</option>
              <option value="deposited">entry into the cashier</option>
              <option value="used">Used</option>
              <option value="spent">spent</option>
            </select>
          </div>
          <div className="last-input">
            <label htmlFor="value">Quantity</label>
            <input
              value={quantity}
              required
              type="text"
              id="value"
              placeholder="$1000.000.000.00"
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
        </div>
        <div className="style-positions">
          <div className="last-select">
            <div>
              <input
                type="Checkbox"
                id="check"
                checked={patrimonCheck}
                onChange={(e) => setPatrimonCheck(e.target.checked)}
              />
              <label htmlFor="check">Patrimon</label>
            </div>
            <select id="patrimon" disabled={!patrimonCheck} required>
              <option value="active">Active</option>
              <option value="passive">Passive</option>
            </select>
          </div>
          <div className="button-submit">
            <button>Registry</button>
          </div>
        </div>
      </form>
      {newdb.length > 0 && (
        <section className="list-previw">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Category</th>
                <th>Date</th>
                <th>Quantity</th>
              </tr>
            </thead>
            <tbody>
              {newdb.map((e, key) => (
                <tr key={key}>
                  <td>{e?.name}</td>
                  <td>{e?.type}</td>
                  <td>{e?.category}</td>
                  <td>{FormatRelativeTime(e?.date)}</td>
                  <td>{Formatter.format(e?.value)}</td>
                </tr>
              ))}
              {/* <tr>
              <td>Kiwify</td>
              <td>E-book</td>
              <td>Entry into the cashier</td>
              <td>10/10/2025</td>
              <td>$1,000.000.00</td>
            </tr>
            <tr>
              <td>Jobar</td>
              <td>Anúcios</td>
              <td>Entry into the cashier</td>
              <td>10/12/2025</td>
              <td>$50,000.000.00</td>
            </tr>
            <tr>
              <td>undefined</td>
              <td>Amenduim</td>
              <td>spent</td>
              <td>12/02/2026</td>
              <td>$50.000</td>
            </tr> */}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
};

export default RegistryMov;
