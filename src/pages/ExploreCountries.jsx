import { useState, useEffect, useMemo } from 'react';
import { fetchAllCountries } from '../services/countryApi.js';
import SearchFilterBar from '../components/SearchFilterBar.jsx';
import CountryCard from '../components/CountryCard.jsx';
import Pagination from '../components/Pagination.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

const PAGE_SIZE = 12;

export default function ExploreCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchAllCountries(controller.signal)
      .then((data) => {
        setCountries(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [retry]);

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return countries
      .filter((c) => {
        const matchesName =
          c.name.common.toLowerCase().includes(q) ||
          (c.capital?.[0] || '').toLowerCase().includes(q);
        const matchesRegion =
          selectedRegion === 'all' || c.region === selectedRegion;
        return matchesName && matchesRegion;
      })
      .sort((a, b) => {
        if (sortBy === 'population') return (b.population || 0) - (a.population || 0);
        if (sortBy === 'area') return (b.area || 0) - (a.area || 0);
        return a.name.common.localeCompare(b.name.common);
      });
  }, [countries, searchQuery, selectedRegion, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredCountries.length / PAGE_SIZE));
  const paginatedCountries = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredCountries.slice(start, start + PAGE_SIZE);
  }, [filteredCountries, page]);

  const handleSearch = (val) => {
    setSearchQuery(val);
    setPage(1);
  };

  const handleRegion = (val) => {
    setSelectedRegion(val);
    setPage(1);
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="badge">Live REST Countries Directory</span>
          <h1>Explore Countries</h1>
          <p className="muted-text">
            Showing {filteredCountries.length} countries with capital, population, currency, language, and flag data.
          </p>
        </div>
      </div>

      <SearchFilterBar
        searchQuery={searchQuery}
        onSearchChange={handleSearch}
        selectedRegion={selectedRegion}
        onRegionChange={handleRegion}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading && (
        <StatusBanner
          type="loading"
          title="Loading Countries"
          message="Fetching live country demographics and flags..."
        />
      )}

      {error && (
        <StatusBanner
          type="error"
          title="Unable to Load Countries"
          message={error}
          onRetry={() => setRetry((r) => r + 1)}
        />
      )}

      {!loading && !error && paginatedCountries.length === 0 && (
        <StatusBanner
          type="empty"
          title="No Matching Countries"
          message={`No countries matched "${searchQuery}" under the selected continent filter.`}
        />
      )}

      {!loading && !error && paginatedCountries.length > 0 && (
        <>
          <div className="country-grid">
            {paginatedCountries.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}