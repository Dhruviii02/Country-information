import { Link } from 'react-router-dom';
import { formatCurrencies, formatLanguages } from '../services/countryApi.js';
import { useCountryHub } from '../context/CountryContext.jsx';

export default function CountryCard({ country }) {
  const { savedCountries, toggleSavedCountry } = useCountryHub();
  const isSaved = savedCountries.some((c) => c.cca3 === country.cca3);

  const capital = country.capital?.[0] || 'N/A';
  const population = country.population ? country.population.toLocaleString() : 'N/A';
  const area = country.area ? `${country.area.toLocaleString()} km²` : 'N/A';

  return (
    <article className="card country-card">
      <div className="flag-wrapper">
        <img
          src={country.flags?.svg || country.flags?.png}
          alt={`Flag of ${country.name.common}`}
          className="country-flag"
          loading="lazy"
        />
        <span className="region-pill">{country.region}</span>
        <button
          type="button"
          className={`save-chip ${isSaved ? 'saved' : ''}`}
          onClick={() => toggleSavedCountry(country)}
        >
          {isSaved ? '★ Saved' : '☆ Save'}
        </button>
      </div>

      <div className="country-body">
        <h3 className="country-title">{country.name.common}</h3>

        <div className="country-specs">
          <p><strong>Capital:</strong> {capital}</p>
          <p><strong>Population:</strong> {population}</p>
          <p><strong>Area:</strong> {area}</p>
          <p><strong>Currency:</strong> {formatCurrencies(country.currencies)}</p>
          <p><strong>Language:</strong> {formatLanguages(country.languages)}</p>
        </div>

        <div className="card-actions">
          <Link to={`/country/${country.cca3}`} className="btn btn-primary btn-sm flex-1">
            Geography &amp; Map &rarr;
          </Link>
          <Link
            to={`/travel-guide?country=${country.cca3}`}
            className="btn btn-secondary btn-sm"
          >
            Guide
          </Link>
        </div>
      </div>
    </article>
  );
}