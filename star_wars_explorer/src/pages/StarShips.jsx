
import { useEffect, useState } from "react";
import { fetchResource } from "../api";
import Card from "../components/Card";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import "../styles/global.css";

export default function Starships() {
  const [starships, setStarships] = useState([]);
  const navigate = useNavigate();

  const getStarships = async (query = "") => {
    const data = await fetchResource("starships", query);
    setStarships(data.results);
  };

  useEffect(() => {
    getStarships();
  }, []);

  return (
    <div className="container">
      <SearchBar onSearch={getStarships} />
      <div className="grid">
        {starships?.map((ship, idx) => (
          <Card
            key={idx}
            title={ship.name}
            subtitle={`Model: ${ship.model}, Manufacturer: ${ship.manufacturer}`}
            onClick={() => navigate(`/starships/${idx + 1}`)}
          />
        ))}
      </div>
    </div>
  );
}
