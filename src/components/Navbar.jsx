import { NavLink, Link } from 'react-router-dom';
import { useCountryHub } from '../context/CountryContext.jsx';

export default function Navbar() {
  const { savedCountries, bestQuizScore } = useCountryHub();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-dot" />
          <span>Country Information Hub</span>
        </Link>

        <nav className="nav-links" aria-label="Main Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Hub Home
          </NavLink>
          <NavLink
            to="/explore"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Explore &amp; Geography
          </NavLink>
          <NavLink
            to="/quiz"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Country Quiz (Best: {bestQuizScore})
          </NavLink>
          <NavLink
            to="/travel-guide"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Travel Guide
          </NavLink>
          <NavLink
            to="/saved"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Saved ({savedCountries.length})
          </NavLink>
        </nav>
      </div>
    </header>
  );
}