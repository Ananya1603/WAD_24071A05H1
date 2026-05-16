import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Footer from "./Footer";
import Login from "./Login";
import Models from "./Models";
import Booking from "./Booking";
import EMI from "./EMI";
import Contact from "./Contact";

function Home() {
  return (
    <div className="page">
      <h2>Welcome to Car Showroom</h2>
      <p style={{ marginTop: 10 }}>Find your dream car at the best price.</p>
      <br />
      <Link to="/models"><button>View Cars</button></Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <span className="brand">Car Showroom</span>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/models">Models</Link>
        <Link to="/booking">Booking</Link>
        <Link to="/emi">EMI</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/models" element={<Models />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/emi" element={<EMI />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
