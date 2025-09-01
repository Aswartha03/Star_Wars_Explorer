
import { useEffect, useState } from "react";
import { fetchResource } from "../api";
import Card from "../components/Card";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import "../styles/global.css";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const navigate = useNavigate();

  const getVehicles = async (query = "") => {
    const data = await fetchResource("vehicles", query);
    setVehicles(data.results);
  };

  useEffect(() => {
    getVehicles();
  }, []);

  return (
    <div className="container">
      <SearchBar onSearch={getVehicles} />
      <div className="grid">
        {vehicles?.map((v, idx) => (
          <Card
            key={idx}
            title={v.name}
            subtitle={`Model: ${v.model}, Manufacturer: ${v.manufacturer}`}
            onClick={() => navigate(`/vehicles/${idx + 1}`)}
          />
        ))}
      </div>
    </div>
  );
}
