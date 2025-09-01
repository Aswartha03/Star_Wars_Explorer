
import { useEffect, useState } from "react";
import { fetchResource } from "../api";
import Card from "../components/Card";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import "../styles/global.css";

export default function Species() {
  const [species, setSpecies] = useState([]);
  const navigate = useNavigate();

  const getSpecies = async (query = "") => {
    const data = await fetchResource("species", query);
    setSpecies(data.results);
  };

  useEffect(() => {
    getSpecies();
  }, []);

  return (
    <div className="container">
      <SearchBar onSearch={getSpecies} />
      <div className="grid">
        {species?.map((s, idx) => (
          <Card
            key={idx}
            title={s.name}
            subtitle={`Classification: ${s.classification}, Language: ${s.language}`}
            onClick={() => navigate(`/species/${idx + 1}`)}
          />
        ))}
      </div>
    </div>
  );
}
