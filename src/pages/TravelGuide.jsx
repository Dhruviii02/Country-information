import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { fetchAllCountries } from '../services/countryApi.js';
import { getCountryTravelProfile } from '../data/travelData.js';
import { useCountryHub } from '../context/CountryContext.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

const INITIAL_TRIP = {
  travelerName: '',
  email: '',
  travelMonth: 'December 2026',
  days: '',
  notes: '',
};

export default function TravelGuide() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { tripPlans, addTripPlan, removeTripPlan } = useCountryHub();

  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCode, setSelectedCode] = useState(searchParams.get('country') || 'IND');

  const [tripForm, setTripForm] = useState(INITIAL_TRIP);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    fetchAllCountries(controller.signal)
      .then((list) => {
        setCountries(list);
        setLoading(false);
      })
      .catch(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const activeCountry = useMemo(() => {
    return (
      countries.find((c) => c.cca3 === selectedCode) ||
      countries.find((c) => c.cca3 === 'IND') ||
      countries[0]
    );
  }, [countries, selectedCode]);

  const guide = useMemo(() => getCountryTravelProfile(activeCountry), [activeCountry]);

  const handleCountrySelect = (code) => {
    setSelectedCode(code);
    setSearchParams({ country: code });
  };

  const validateTrip = (values) => {
    const next = {};
    if (!values.travelerName.trim() || values.travelerName.trim().length < 3) {
      next.travelerName = 'Enter traveler name (minimum 3 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    const dayCount = Number(values.days);
    if (values.days === '' || dayCount < 1 || dayCount > 60) {
      next.days = 'Duration must be between 1 and 60 days.';
    }
    if (!values.notes.trim() || values.notes.trim().length < 10) {
      next.notes = 'Add at least 10 characters of itinerary notes.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTripForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleTripSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateTrip(tripForm);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    addTripPlan({
      ...tripForm,
      countryName: activeCountry?.name?.common || selectedCode,
      countryCode: activeCountry?.cca3 || selectedCode,
    });
    setTripForm(INITIAL_TRIP);
    setErrors({});
  };

  if (loading) {
    return (
      <StatusBanner
        type="loading"
        title="Loading Travel Guides"
        message="Preparing destination highlights, local cuisine, and cultural tips..."
      />
    );
  }

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="badge">Destination Handbook &amp; Itinerary Builder</span>
          <h1>Travel Guide</h1>
          <p className="muted-text">
            Explore best places to visit, local food, cultural etiquette, and practical travel tips.
          </p>
        </div>

        <div className="filter-group">
          <label htmlFor="guideCountrySelect">Select Destination Country</label>
          <select
            id="guideCountrySelect"
            className="input"
            value={activeCountry?.cca3 || ''}
            onChange={(e) => handleCountrySelect(e.target.value)}
          >
            {countries.map((c) => (
              <option key={c.cca3} value={c.cca3}>
                {c.name.common} ({c.region})
              </option>
            ))}
          </select>
        </div>
      </div>

      {activeCountry && guide && (
        <>
          <section className="card guide-banner">
            <img
              src={activeCountry.flags?.svg || activeCountry.flags?.png}
              alt={activeCountry.name.common}
              className="guide-flag"
            />
            <div>
              <h2>{activeCountry.name.common} Travel Guide</h2>
              <p className="muted-text">
                Capital: <strong>{activeCountry.capital?.[0] || 'N/A'}</strong> &bull; Region:{' '}
                <strong>{activeCountry.region}</strong>
              </p>
              <Link
                to={`/country/${activeCountry.cca3}`}
                className="accent-link"
                style={{ display: 'inline-block', marginTop: '0.4rem' }}
              >
                View Full Geography &amp; Map &rarr;
              </Link>
            </div>
          </section>

          <div className="grid-2">
            <article className="card">
              <span className="badge">Top Destinations</span>
              <h3 className="module-title">Best Places to Visit</h3>
              <ul className="styled-list">
                {guide.bestPlaces.map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>
            </article>

            <article className="card">
              <span className="badge">Culinary Highlights</span>
              <h3 className="module-title">Must-Try Local Food</h3>
              <ul className="styled-list">
                {guide.localFood.map((dish) => (
                  <li key={dish}>{dish}</li>
                ))}
              </ul>
            </article>

            <article className="card">
              <span className="badge">Heritage &amp; Customs</span>
              <h3 className="module-title">Local Culture</h3>
              <p className="muted-text" style={{ marginTop: '0.5rem' }}>
                {guide.culture}
              </p>
            </article>

            <article className="card">
              <span className="badge">Smart Advice</span>
              <h3 className="module-title">Essential Travel Tips</h3>
              <ul className="styled-list">
                {guide.travelTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </article>
          </div>
        </>
      )}

      {/* Controlled Validated Trip Planner Form */}
      <div className="split-layout">
        <form className="card form-card" onSubmit={handleTripSubmit} noValidate>
          <span className="badge">Validated Trip Planner</span>
          <h3>Plan a Visit to {activeCountry?.name?.common}</h3>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="travelerName">Traveler Name *</label>
              <input
                id="travelerName"
                name="travelerName"
                type="text"
                className={`input ${errors.travelerName ? 'input-error' : ''}`}
                placeholder="Het Patel"
                value={tripForm.travelerName}
                onChange={handleChange}
              />
              {errors.travelerName && <span className="error-text">{errors.travelerName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                name="email"
                type="email"
                className={`input ${errors.email ? 'input-error' : ''}`}
                placeholder="you@example.com"
                value={tripForm.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="travelMonth">Target Month</label>
              <select
                id="travelMonth"
                name="travelMonth"
                className="input"
                value={tripForm.travelMonth}
                onChange={handleChange}
              >
                <option value="December 2026">December 2026</option>
                <option value="January 2027">January 2027</option>
                <option value="May 2027">May 2027</option>
                <option value="October 2027">October 2027</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="days">Trip Duration (Days) *</label>
              <input
                id="days"
                name="days"
                type="number"
                min="1"
                max="60"
                className={`input ${errors.days ? 'input-error' : ''}`}
                placeholder="7"
                value={tripForm.days}
                onChange={handleChange}
              />
              {errors.days && <span className="error-text">{errors.days}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Landmarks &amp; Food Checklist (min 10 chars) *</label>
            <textarea
              id="notes"
              name="notes"
              rows="3"
              className={`input ${errors.notes ? 'input-error' : ''}`}
              placeholder="List places, landmarks, and dishes you want to experience..."
              value={tripForm.notes}
              onChange={handleChange}
            />
            {errors.notes && <span className="error-text">{errors.notes}</span>}
          </div>

          <button type="submit" className="btn btn-primary full-width">
            Save Trip Itinerary
          </button>
        </form>

        <section className="card">
          <h3>Saved Trip Itineraries ({tripPlans.length})</h3>
          {tripPlans.length === 0 ? (
            <p className="muted-text" style={{ marginTop: '0.75rem' }}>
              No trips planned yet. Validate and save your first destination itinerary using the form.
            </p>
          ) : (
            <div className="trip-list">
              {tripPlans.map((trip) => (
                <article key={trip.id} className="trip-item">
                  <div className="trip-top">
                    <strong>{trip.countryName}</strong>
                    <span className="badge">
                      {trip.travelMonth} &bull; {trip.days} Days
                    </span>
                  </div>
                  <p className="muted-text">
                    {trip.travelerName} ({trip.email})
                  </p>
                  <p style={{ fontSize: '0.9rem' }}>{trip.notes}</p>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ alignSelf: 'flex-end' }}
                    onClick={() => removeTripPlan(trip.id)}
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}