
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchResource } from "../api"; 
import "../styles/card.css";

function Films() {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFilms() {
      try {
        const data = await fetchResource("films");
        setFilms(data.results || []); 
      } catch (err) {
        console.error("Error fetching films:", err);
      } finally {
        setLoading(false);
      }
    }
    loadFilms();
  }, []);

  if (loading) return <p>Loading films...</p>;

  return (
    <div className="card-container">
      {films?.map((film) => {
        
        const id = film.url.split("/").filter(Boolean).pop();
        return (
          <Link to={`/films/${id}`} key={id} className="card">
            <h2>{film.title}</h2>
            <p><strong>Director:</strong> {film.director}</p>
            <p><strong>Release Date:</strong> {film.release_date}</p>
          </Link>
        );
      })}
    </div>
  );
}

export default Films;
