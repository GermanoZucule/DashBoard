// import './App.css'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Routs from './routes/routes';

function App() {
  return (
    <>
      <Routs />
      <ToastContainer />
    </>
  );
}

export default App;
