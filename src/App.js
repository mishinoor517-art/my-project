import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./component/Navbar";
import Home from "./component/Home";
import About from "./component/About";
import Services from "./component/Services";
import Contact from "./component/Contact";
import Alert from "./component/Alert";

import "./App.css";

function App() {
  return (
    <Router>

      <Navbar title="MyBrand" aboutText="About Us" />

      <Alert message="Welcome!" />

      <div className="container" style={{ marginTop: "100px" }}>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

      </div>

    </Router>
  );
}

export default App;