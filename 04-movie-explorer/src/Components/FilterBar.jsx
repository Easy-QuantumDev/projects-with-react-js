
function FilterBar({ filters, onFilterChange, onReset ,SortOrder,onSortSearch}) {
  return (
    <div className="filter-bar">
      <select
        value={filters.type}
        onChange={(e) =>
          onFilterChange("type", e.target.value)
        }
      >
        <option value="movie">Movies</option>
        <option value="series">Series</option>
        <option value="episode">Episodes</option>
      </select>
      <select name="" value={SortOrder} onChange={(e)=>onSortSearch(e.target.value)} id="">
        
        <option value="default">Default Order</option>
        <option value="rating-desc">Highest Rating</option>
        <option value="rating-asc">Lowest Rating</option>
        <option value="year-desc">Newest First</option>
        <option value="year-asc">Oldest First</option>
        <option value="title-asc">Title A-Z</option>
        <option value="title-desc">Title Z-A</option>
      
      </select>

      <input
        type="number"
        placeholder="Release Year"
        min="1900"
        max={new Date().getFullYear()}
        value={filters.year}
        onChange={(e) =>
          onFilterChange("year", e.target.value)
        }
      />

      <button type="button" onClick={onReset}>
        Reset Filters
      </button>
    </div>
  );
}

export default FilterBar;
