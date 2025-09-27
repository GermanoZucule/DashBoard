import { Link } from 'react-router-dom';
import './errorpage.css';
const ErrorPage = () => {
  return (
    <div className="error-page">
      <h1>O'Ppss!</h1>
      <h2>Have an error</h2>
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default ErrorPage;
