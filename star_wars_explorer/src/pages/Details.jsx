
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchResource } from "../api";
import "../styles/global.css";

export default function Details() {
  const { category, id } = useParams(); 
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetchResource(`${category}/${id}`);
        setData(res);
      } catch (err) {
        console.error("Error loading details:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [category, id]);

  if (loading) return <p className="container">Loading...</p>;
  if (!data) return <p className="container">No details found.</p>;

  return (
    <div className="container">
      <h1>{data.title || data.name}</h1>
      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
          marginTop: "20px",
        }}
      >
        <tbody>
          {Object.entries(data).map(([key, value]) => (
            <tr key={key}>
              <td
                style={{
                  border: "1px solid #ddd",
                  padding: "8px",
                  fontWeight: "bold",
                  width: "200px",
                  textTransform: "capitalize",
                }}
              >
                {key}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                {Array.isArray(value) ? value.join(", ") : value.toString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
