import React, { useEffect, useContext } from "react";
import FlightList from "../components/FlightList";
import FlightContext from "../context/FlightContext";

import indigo from "../assets/indigo.png";
import airindia from "../assets/airindia.png";
import emirates from "../assets/emirates.png";
import spicejet from "../assets/spicejet.png";
import qatar from "../assets/qatar.png";

export default function Home() {
  const { dispatch } = useContext(FlightContext);

  useEffect(() => {
    const flights = [
      { id: 1, name: "IndiGo", price: "₹4500", route: "Delhi → Mumbai", img: indigo },
      { id: 2, name: "Air India", price: "₹8900", route: "Hyderabad → Singapore", img: airindia },
      { id: 3, name: "Emirates", price: "₹12000", route: "Mumbai → Dubai", img: emirates },
      { id: 4, name: "SpiceJet", price: "₹5200", route: "Chennai → Goa", img: spicejet },
      { id: 5, name: "Qatar Airways", price: "₹14500", route: "Bangalore → Doha", img: qatar },
    ];

    dispatch({ type: "SET_FLIGHTS", payload: flights });
  }, [dispatch]);

  return (
    <div
      style={{
        padding: "30px",
        textAlign: "center",
        background: "linear-gradient(135deg, #eef3ff, #f7f9ff)",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          fontSize: "40px",
          fontWeight: "700",
          background: "linear-gradient(90deg, #0b53be, #4a8cff)",
          WebkitBackgroundClip: "text",
          color: "transparent",
          marginBottom: "10px",
          letterSpacing: "1px",
        }}
      >
        Welcome to Smart Flight Dashboard
      </h1>

      <h1
        style={{
          fontSize: "24px",
          fontWeight: "500",
          color: "#444",
          marginBottom: "35px",
        }}
      >
        Find and compare flights easily.
      </h1>

      <FlightList />
    </div>
  );
}
