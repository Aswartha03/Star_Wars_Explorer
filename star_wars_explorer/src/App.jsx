// App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Films from "./pages/Films";
import People from "./pages/People";
import Planets from "./pages/Planets";
import Species from "./pages/Species";
import Vehicles from "./pages/Vehicles";
import Starships from "./pages/Starships";
import Details from "./pages/Details";
import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Default redirect to Films */}
        <Route path="/" element={<Navigate to="/films" />} />

        {/* List pages */}
        <Route path="/films" element={<Films />} />
        <Route path="/people" element={<People />} />
        <Route path="/planets" element={<Planets />} />
        <Route path="/species" element={<Species />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/starships" element={<Starships />} />

        {/* Single universal details route */}
        <Route path="/:category/:id" element={<Details />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
