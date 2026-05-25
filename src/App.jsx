import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Servicios from "./pages/Servicios";
import ScrollToTop from "./components/ScrollToTop";
import TrabajaConNosotros from "./pages/TrabajaConNosotros";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profesionales from "./pages/Profesionales";

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/TrabajaConNosotros" element={<TrabajaConNosotros />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/Profesionales" element={<Profesionales />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;