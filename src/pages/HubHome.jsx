import { Link } from 'react-router-dom';
import { useCountryHub } from '../context/CountryContext.jsx';
import TravelGoalCounter from '../components/TravelGoalCounter.jsx';

const HUB_MODULES = [
  {
    id: 'search',
    badge: 'Live REST API',
    title: 'Country Search & Demographics',
    desc: 'Search 250+ countries by name or capital and view population, currencies, languages, and official flags.',
    link: '/explore',
    cta: 'Search Countries',
  },
  {
    id: 'geo',
    badge: 'Maps & Borders',
    title: 'Geography, Landmarks & Maps',
    desc: 'Inspect continent data, land area, interactive maps, clickable neighboring countries, and famous landmarks.',
    link: '/country/IND',
    cta: 'Explore India Profile',
  },
  {
    id: 'quiz',
    badge: 'Interactive Game',
    title: 'Global Flag & Capital Quiz',
    desc: 'Test your world knowledge across Flag, Capital City, and Geography challenges with live streak tracking.',
    link: '/quiz',
    cta: 'Start Country Quiz',
  },
  {
    id: 'guide',
    badge: 'Culture & Itinerary',
    title: 'Travel Guide & Trip Planner',
    desc: 'Discover top destinations, local cuisine, cultural etiquette, travel tips, and plan your next trip.',
    link: '/travel-guide',
    cta: 'Open Travel Guide',
  },
];

export default function HubHome() {
  const { savedCountries, tripPlans, bestQuizScore } = useCountryHub();

  return (
    <div className="page-stack">
      <section className="hero">
        <span className="badge">Global Geography &amp; Travel Portal</span>
        <h1>Country Information Hub</h1>
        <p className="hero-subtitle">
          Explore comprehensive country demographics, flags, interactive maps, neighboring
          borders, iconic landmarks, curated travel guides, and a live geography quiz.
        </p>
        <div className="hero-actions">
          <Link to="/explore" className="btn btn-primary">
            Explore All Countries &rarr;
          </Link>
          <Link to="/quiz" className="btn btn-secondary">
            Play Country Quiz
          </Link>
        </div>
      </section>

      <div className="stats-strip">
        <div className="stat-tile">
          <span className="muted-text">Saved Countries</span>
          <strong>{savedCountries.length}</strong>
        </div>
        <div className="stat-tile">
          <span className="muted-text">Planned Trips</span>
          <strong>{tripPlans.length}</strong>
        </div>
        <div className="stat-tile">
          <span className="muted-text">Best Quiz Score</span>
          <strong>{bestQuizScore} pts</strong>
        </div>
      </div>

      <section className="grid-2">
        {HUB_MODULES.map((mod) => (
          <article key={mod.id} className="card module-card">
            <div>
              <span className="badge">{mod.badge}</span>
              <h3 className="module-title">{mod.title}</h3>
              <p className="muted-text">{mod.desc}</p>
            </div>
            <Link to={mod.link} className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start' }}>
              {mod.cta} &rarr;
            </Link>
          </article>
        ))}
      </section>

      <TravelGoalCounter savedCount={savedCountries.length} />
    </div>
  );
}