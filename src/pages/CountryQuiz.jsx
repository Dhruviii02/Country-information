import { useState, useEffect } from 'react';
import { fetchAllCountries } from '../services/countryApi.js';
import { useCountryHub } from '../context/CountryContext.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

export default function CountryQuiz() {
  const { bestQuizScore, recordQuizScore } = useCountryHub();
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [quizMode, setQuizMode] = useState('flag');
  const [question, setQuestion] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [questionCount, setQuestionCount] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    fetchAllCountries(controller.signal)
      .then((list) => {
        const valid = list.filter((c) => c.capital && c.capital.length > 0 && c.flags?.png);
        setCountries(valid);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const buildQuestion = (pool, mode) => {
    if (!pool || pool.length < 4) return null;
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const choices = shuffled.slice(0, 4);
    const target = choices[Math.floor(Math.random() * 4)];

    return {
      target,
      options: choices.map((c) => c.name.common),
      mode,
    };
  };

  useEffect(() => {
    if (countries.length >= 4) {
      setQuestion(buildQuestion(countries, quizMode));
      setSelectedOption(null);
    }
  }, [countries, quizMode]);

  const handleAnswer = (choice) => {
    if (selectedOption) return;
    setSelectedOption(choice);

    if (choice === question.target.name.common) {
      const nextScore = score + 10;
      setScore(nextScore);
      setStreak((s) => s + 1);
      recordQuizScore(nextScore);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    setQuestion(buildQuestion(countries, quizMode));
    setSelectedOption(null);
    setQuestionCount((c) => c + 1);
  };

  const handleReset = () => {
    setScore(0);
    setStreak(0);
    setQuestionCount(1);
    setSelectedOption(null);
    setQuestion(buildQuestion(countries, quizMode));
  };

  if (loading) {
    return (
      <StatusBanner
        type="loading"
        title="Preparing Country Quiz"
        message="Loading flags and capitals from REST Countries API..."
      />
    );
  }

  if (error || !question) {
    return <StatusBanner type="error" title="Quiz Unavailable" message={error} />;
  }

  const isCorrect = selectedOption === question.target.name.common;

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="badge">Interactive World Challenge</span>
          <h1>Country Quiz</h1>
          <p className="muted-text">
            Identify countries by their official flags, capital cities, or geographical clues.
          </p>
        </div>

        <div className="hero-actions">
          <button
            type="button"
            className={`btn btn-sm ${quizMode === 'flag' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setQuizMode('flag')}
          >
            Flag Mode
          </button>
          <button
            type="button"
            className={`btn btn-sm ${quizMode === 'capital' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setQuizMode('capital')}
          >
            Capital Mode
          </button>
          <button
            type="button"
            className={`btn btn-sm ${quizMode === 'geography' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setQuizMode('geography')}
          >
            Geography Clue Mode
          </button>
        </div>
      </div>

      <div className="stats-strip">
        <div className="stat-tile">
          <span className="muted-text">Question</span>
          <strong>#{questionCount}</strong>
        </div>
        <div className="stat-tile">
          <span className="muted-text">Current Score</span>
          <strong>{score} pts</strong>
        </div>
        <div className="stat-tile">
          <span className="muted-text">Current Streak</span>
          <strong>{streak} 🔥</strong>
        </div>
        <div className="stat-tile">
          <span className="muted-text">All-Time Best</span>
          <strong>{bestQuizScore} pts</strong>
        </div>
      </div>

      <section className="card quiz-card">
        {question.mode === 'flag' && (
          <div className="quiz-prompt">
            <h3>Which country does this flag belong to?</h3>
            <img
              src={question.target.flags.svg || question.target.flags.png}
              alt="Mystery country flag"
              className="quiz-flag"
            />
          </div>
        )}

        {question.mode === 'capital' && (
          <div className="quiz-prompt">
            <h3>Which country has the capital city:</h3>
            <div className="quiz-clue-box">{question.target.capital[0]}</div>
          </div>
        )}

        {question.mode === 'geography' && (
          <div className="quiz-prompt">
            <h3>Identify the country from these geographical facts:</h3>
            <div className="quiz-clue-box">
              Region: <strong>{question.target.region}</strong> &bull; Capital:{' '}
              <strong>{question.target.capital[0]}</strong> &bull; Area:{' '}
              <strong>{question.target.area?.toLocaleString()} km²</strong>
            </div>
          </div>
        )}

        <div className="quiz-options">
          {question.options.map((option) => {
            let stateClass = 'btn-secondary';
            if (selectedOption) {
              if (option === question.target.name.common) {
                stateClass = 'btn-correct';
              } else if (option === selectedOption) {
                stateClass = 'btn-wrong';
              }
            }
            return (
              <button
                key={option}
                type="button"
                className={`btn quiz-option-btn ${stateClass}`}
                onClick={() => handleAnswer(option)}
                disabled={Boolean(selectedOption)}
              >
                {option}
              </button>
            );
          })}
        </div>

        {selectedOption && (
          <div className="quiz-feedback">
            <p className={isCorrect ? 'text-success' : 'text-danger'}>
              {isCorrect
                ? `Correct! +10 points — ${question.target.name.common} (Capital: ${question.target.capital[0]}).`
                : `Incorrect! The correct answer was ${question.target.name.common}.`}
            </p>
            <div className="hero-actions">
              <button type="button" className="btn btn-primary" onClick={handleNext}>
                Next Question &rarr;
              </button>
              <button type="button" className="btn btn-ghost" onClick={handleReset}>
                Reset Score
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}