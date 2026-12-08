import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  fetchCountryByCode,
  fetchCountriesByCodes,
  formatCurrencies,
  formatLanguages,
} from '../services/countryApi.js';
import { getCountryTravelProfile } from '../data/travelData.js';
import { useCountryHub } from '../context/CountryContext.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

export default function CountryDetails() {
  const { code } = useParams();
  const { savedCountries, toggleSavedCountry } = useCountryHub();

  const [country, setCountry] = useState(null);
  const [neighbors, setNeighbors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setNeighbors([]);

    fetchCountryByCode(code, controller.signal)
      .then(async (data) => {
        setCountry(data);
        if (data.borders && data.borders.length > 0) {
          const borderList = await fetchCountriesByCodes(data.borders, controller.signal);
          setNeighbors(borderList);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [code]);

  if (loading) {
    return (
      <StatusBanner
        type="loading"
        title="Loading Country Profile"
        message="Fetching geography, border neighbors, map coordinates, and landmarks..."
      />
    );
  }

  if (error || !country) {
    return (
      <div className="page-stack">
        <Link to="/explore" className="accent-link">&larr; Back to Explore</Link>
        <StatusBanner type="error" title="Country Not Found" message={error} />
      </div>
    );
  }

  const isSaved = savedCountries.some((c) => c.cca3 === country.cca3);
  const guide = getCountryTravelProfile(country);
  const [lat, lng] = country.latlng || [20, 0];
  const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 8}%2C${
    lat - 6
  }%2C${lng + 8}%2C${lat + 6}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div className="page-stack">
      <div className="page-header">
        <Link to="/explore" className="accent-link">&larr; Back to Country Directory</Link>
        <div className="hero-actions">
          <button
            type="button"
            className={`btn btn-sm ${isSaved ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => toggleSavedCountry(country)}
          >
            {isSaved ? '★ Saved in List' : '☆ Save Country'}
          </button>
          <Link
            to={`/travel-guide?country=${country.cca3}`}
            className="btn btn-outline btn-sm"
          >
            Open Full Travel Guide &rarr;
          </Link>
        </div>
      </div>

      {/* Flag & Core Demographics */}
      <article className="card detail-hero-grid">
        <img
          src={country.flags?.svg || country.flags?.png}
          alt={`Flag of ${country.name.common}`}
          className="detail-flag"
        />

        <div className="detail-info">
          <div>
            <span className="badge">{country.region} &bull; {country.cca3}</span>
            <h1>{country.name.common}</h1>
            <p className="muted-text">Official Name: {country.name.official}</p>
          </div>

          <div className="info-grid-2">
            <div>
              <h4>Core Demographics</h4>
              <p><strong>Capital:</strong> {country.capital?.join(', ') || 'N/A'}</p>
              <p><strong>Population:</strong> {country.population?.toLocaleString() || 'N/A'}</p>
              <p><strong>Currency:</strong> {formatCurrencies(country.currencies)}</p>
              <p><strong>Languages:</strong> {formatLanguages(country.languages)}</p>
            </div>

            <div>
              <h4>Geographical Information</h4>
              <p><strong>Continent / Region:</strong> {country.region}</p>
              <p><strong>Subregion:</strong> {country.subregion || 'N/A'}</p>
              <p><strong>Total Area:</strong> {country.area ? `${country.area.toLocaleString()} km²` : 'N/A'}</p>
              <p><strong>Coordinates:</strong> {lat.toFixed(2)}°, {lng.toFixed(2)}°</p>
            </div>
          </div>

          {/* Neighboring Countries */}
          <div>
            <h4>Neighboring Countries ({neighbors.length})</h4>
            {neighbors.length === 0 ? (
              <p className="muted-text">Island nation or no land border neighbors.</p>
            ) : (
              <div className="neighbor-row">
                {neighbors.map((nb) => (
                  <Link key={nb.cca3} to={`/country/${nb.cca3}`} className="neighbor-chip">
                    <img src={nb.flags?.png} alt={nb.name.common} />
                    <span>{nb.name.common}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>

      {/* Interactive Map Section */}
      <section className="card map-section">
        <div className="page-header">
          <div>
            <h3>Interactive Map &amp; Location</h3>
            <p className="muted-text">Centered at {lat.toFixed(2)}° N, {lng.toFixed(2)}° E</p>
          </div>
          {country.maps?.googleMaps && (
            <a
              href={country.maps.googleMaps}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm"
            >
              Open in Google Maps &nearr;
            </a>
          )}
        </div>
        <iframe
          title={`Map of ${country.name.common}`}
          src={mapEmbedUrl}
          className="country-map-frame"
          loading="lazy"
        />
      </section>

      {/* Famous Tourist Attractions & Landmarks */}
      {guide && (
        <section className="page-stack">
          <h2>Famous Tourist Attractions &amp; Landmarks</h2>
          <div className="grid-3">
            {guide.landmarks.map((item) => (
              <article key={item.name} className="card">
                <span className="badge">{item.type}</span>
                <h3 className="module-title">{item.name}</h3>
                <p className="muted-text">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}