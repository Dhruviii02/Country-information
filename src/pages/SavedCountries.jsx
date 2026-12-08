import { Link } from 'react-router-dom';
import { useCountryHub } from '../context/CountryContext.jsx';
import CountryCard from '../components/CountryCard.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

export default function SavedCountries() {
  const { savedCountries, clearSavedCountries } = useCountryHub();

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="badge">Personal Exploration List</span>
          <h1>Saved Countries</h1>
          <p className="muted-text">
            Bookmarked countries stored in your browser&apos;s localStorage.
          </p>
        </div>
        {savedCountries.length > 0 && (
          <button
            type="button"
            className="btn btn-outline"
            onClick={clearSavedCountries}
          >
            Clear All ({savedCountries.length})
          </button>
        )}
      </div>

      {savedCountries.length === 0 ? (
        <div className="page-stack">
          <StatusBanner
            type="empty"
            title="No Saved Countries Yet"
            message="Click '☆ Save' on any country card to build your world exploration list."
          />
          <div className="center-row">
            <Link to="/explore" className="btn btn-primary">
              Browse Countries
            </Link>
          </div>
        </div>
      ) : (
        <div className="country-grid">
          {savedCountries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}
    </div>
  );
}