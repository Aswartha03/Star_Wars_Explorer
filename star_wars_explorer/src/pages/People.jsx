import { useEffect, useState } from "react";
import { fetchResource } from "../api";
import Card from "../components/Card";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import "../styles/global.css";
const getIdFromUrl = (url) => url.match(/\/(\d+)\/?$/)?.[1];
export default function People() {
  const [people, setPeople] = useState([]);
  const navigate = useNavigate();

  const getPeople = async (query = "") => {
    const data = await fetchResource("people", query);
    setPeople(data.results);
  };

  useEffect(() => {
    getPeople();
  }, []);

  return (
    <div className="container">
      <SearchBar onSearch={getPeople} />
      <div className="grid">
        {people?.map((p, idx) => (
          <Card
            key={p.url}
            title={p.name}
            subtitle={`Gender: ${p.gender}`}
            onClick={() => navigate(`/people/${getIdFromUrl(p.url)}`)}
          />
        ))}
      </div>
    </div>
  );
}
