import { useState } from 'react';

export default function TravelGoalCounter({ savedCount }) {
  const [targetCountries, setTargetCountries] = useState(5);

  const increment = () => setTargetCountries((prev) => Math.min(prev + 1, 50));
  const decrement = () => setTargetCountries((prev) => Math.max(prev - 1, 1));
  const reset = () => setTargetCountries(5);

  const progress = Math.min(Math.round((savedCount / targetCountries) * 100), 100);

  return (
    <section className="card counter-card">
      <div className="counter-top">
        <div>
          <span className="badge">useState Exploration Tracker</span>
          <h3>World Bucket-List Goal</h3>
          <p className="muted-text">
            Set how many countries you aim to explore and compare against your Saved list.
          </p>
        </div>
        <div className="goal-pill">
          <span>Progress</span>
          <strong>
            {savedCount} / {targetCountries} ({progress}%)
          </strong>
        </div>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="counter-controls">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={decrement}
          disabled={targetCountries <= 1}
          aria-label="Decrease goal"
        >
          &minus;
        </button>
        <span className="counter-value">{targetCountries} Countries</span>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={increment}
          disabled={targetCountries >= 50}
          aria-label="Increase goal"
        >
          +
        </button>
        <button type="button" className="btn btn-ghost" onClick={reset}>
          Reset
        </button>
      </div>
    </section>
  );
}