
import { useEffect, useState } from "react";
import { fetchResource } from "../api";
import Card from "../components/Card";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import "../styles/global.css";

export default function Planets() {
  const [planets, setPlanets] = useState([]);
  const navigate = useNavigate();

  const getPlanets = async (query = "") => {
    const data = await fetchResource("planets", query);
    setPlanets(data.results);
  };

  useEffect(() => {
    getPlanets();
  }, []);

  return (
    <div className="container">
      <SearchBar onSearch={getPlanets} />
      <div className="grid">
        {planets?.map((planet, idx) => (
          <Card
            key={idx}
            title={planet.name}
            subtitle={`Climate: ${planet.climate}, Population: ${planet.population}`}
            onClick={() => navigate(`/planets/${idx + 1}`)}
          />
        ))}
      </div>
    </div>
  );
}
