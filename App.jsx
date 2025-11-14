import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import FlightDetails from "./components/FlightDetails";
import { FlightProvider } from "./context/FlightContext";
import "./app.css";

export default function App() {
  return (
    <BrowserRouter>
      <FlightProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/flight/:id" element={<FlightDetails />} />
        </Routes>
      </FlightProvider>
    </BrowserRouter>
  );
}
