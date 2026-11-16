
import { useState } from "react";
import { Search } from "lucide-react";

function SearchBar({ onSearch }) {
  const [searchValue, setSearchValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const city = searchValue.trim();

    if (!city) return;

    onSearch(city);
    setSearchValue("");
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <Search size={20} className="search-icon" />

      <input
        type="text"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder="Search for a city..."
      />

      <button type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
