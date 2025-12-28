
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import EditFormPage from "./Components/EditFormPage";
import Navbar from "./Components/Navbar";
import { LandingProvider } from "./Components/LandingContext";

function App() {
  return (
    <LandingProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/edit" element={<EditFormPage />} />
        </Routes>
      </Router>
    </LandingProvider>
  );
}

export default App;

