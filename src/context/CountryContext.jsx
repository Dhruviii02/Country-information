import { createContext, useContext, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';

const CountryContext = createContext(null);

export function CountryProvider({ children }) {
  const [savedCountries, setSavedCountries] = useLocalStorage('cih_saved_v1', []);
  const [tripPlans, setTripPlans] = useLocalStorage('cih_trips_v1', []);
  const [bestQuizScore, setBestQuizScore] = useLocalStorage('cih_quiz_best_v1', 0);
  const [toast, setToast] = useState('');

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2600);
  };

  const toggleSavedCountry = (country) => {
    setSavedCountries((prev) => {
      const exists = prev.some((c) => c.cca3 === country.cca3);
      if (exists) {
        notify(`Removed ${country.name.common} from Saved List`);
        return prev.filter((c) => c.cca3 !== country.cca3);
      }
      notify(`Saved ${country.name.common} to Exploration List`);
      return [country, ...prev];
    });
  };

  const clearSavedCountries = () => {
    setSavedCountries([]);
    notify('Cleared saved countries');
  };

  const addTripPlan = (plan) => {
    setTripPlans((prev) => [{ id: Date.now(), ...plan }, ...prev]);
    notify(`Trip itinerary for ${plan.countryName} saved!`);
  };

  const removeTripPlan = (id) => {
    setTripPlans((prev) => prev.filter((item) => item.id !== id));
    notify('Trip itinerary removed');
  };

  const recordQuizScore = (score) => {
    if (score > bestQuizScore) {
      setBestQuizScore(score);
    }
  };

  return (
    <CountryContext.Provider
      value={{
        savedCountries,
        toggleSavedCountry,
        clearSavedCountries,
        tripPlans,
        addTripPlan,
        removeTripPlan,
        bestQuizScore,
        recordQuizScore,
        toast,
      }}
    >
      {children}
    </CountryContext.Provider>
  );
}

export function useCountryHub() {
  const ctx = useContext(CountryContext);
  if (!ctx) {
    throw new Error('useCountryHub must be used within CountryProvider');
  }
  return ctx;
}