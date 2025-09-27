import { useState, useEffect } from 'react';
import { FormatRelativeTime } from '../../../utils/FormatDate';
import { Formatter } from '../../CurrencyFormatter';
import './listmov.css';
const ListMov = () => {
  const [db, setDb] = useState([]);
  const newdb = [...db].sort((a, b) => {
    return new Date(b.date) - new Date(a.date);
  });
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('dataBase'));
    const datamov = data ? data : [];
    setDb(datamov);
  }, []);
  return (
    <section className="list-mov">
      <h1>History of you Maney mov</h1>
      <article className="list-view">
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
      </article>
    </section>
  );
};

export default ListMov;
