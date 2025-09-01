
import "../styles/card.css";

export default function Card({ title, subtitle, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}
