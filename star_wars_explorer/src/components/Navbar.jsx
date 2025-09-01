
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const links = ["films", "people", "planets", "species", "vehicles", "starships"];

  return (
    <nav>
      {links.map((link) => (
        <NavLink
          key={link}
          to={`/${link}`}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          {link.charAt(0).toUpperCase() + link.slice(1)}
        </NavLink>
      ))}
    </nav>
  );
}
