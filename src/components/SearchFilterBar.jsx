export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedRegion,
  onRegionChange,
  sortBy,
  onSortChange,
}) {
  return (
    <section className="filter-bar card" aria-label="Search and filter countries">
      <div className="filter-group filter-grow">
        <label htmlFor="countrySearch">Search Country by Name or Capital</label>
        <input
          id="countrySearch"
          type="text"
          className="input"
          placeholder="e.g. India, Japan, Switzerland, Brazil, Tokyo..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="regionFilter">Continent / Region</label>
        <select
          id="regionFilter"
          className="input"
          value={selectedRegion}
          onChange={(e) => onRegionChange(e.target.value)}
        >
          <option value="all">All Continents</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Americas">Americas</option>
          <option value="Africa">Africa</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sortFilter">Sort By</label>
        <select
          id="sortFilter"
          className="input"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="name">Alphabetical (A–Z)</option>
          <option value="population">Highest Population</option>
          <option value="area">Largest Area (km²)</option>
        </select>
      </div>
    </section>
  );
}