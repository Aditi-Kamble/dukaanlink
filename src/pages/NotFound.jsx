import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="container" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn">
        Go home
      </Link>
    </main>
  );
}

export default NotFound;