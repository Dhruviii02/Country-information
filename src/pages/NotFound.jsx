import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="status-box">
      <span className="badge">404 Error</span>
      <h1>Page Not Found</h1>
      <p className="muted-text">The requested route does not exist in Country Information Hub.</p>
      <Link to="/" className="btn btn-primary">
        Return to Hub Home
      </Link>
    </div>
  );
}