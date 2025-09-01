
import { useState, useEffect } from "react";
import "../styles/searchbar.css";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(query);
    }, 500);

    return () => clearTimeout(handler);
  }, [query]);

  return (
    <input
      type="text"
      className="searchbar"
      placeholder="Search..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}
