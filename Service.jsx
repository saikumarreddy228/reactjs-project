import React, { useState, useEffect } from "react";
import FlightList from "../components/FlightList";

export default function Service() {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        // Assuming your API is running on localhost:5000
        // and the endpoint to get flights is /api/flights
        const response = await fetch("http://localhost:5000/api/flights");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setFlights(data);
      } catch (e) {
        if (e instanceof TypeError && e.message === "Failed to fetch") {
          setError(
            "Could not connect to the server. Please ensure the backend API is running on http://localhost:5000 and that CORS is configured."
          );
        } else {
          setError(e.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFlights();
  }, []); // The empty dependency array ensures this runs only once on mount

  return (
    <div style={{ padding: 20 }}>
      <h1
        style={{
          textAlign: "center",
          fontSize: "36px",
          fontWeight: "700",
          background: "linear-gradient(90deg, #0b53be, #4a8cff)",
          WebkitBackgroundClip: "text",
          color: "transparent",
          letterSpacing: "1px",
          margin: "20px 0",
        }}
      >
        Flight Services
      </h1>

      {loading && <p style={{ textAlign: "center" }}>Loading flights...</p>}
      {error && <p style={{ textAlign: "center", color: "red" }}>Error: {error}</p>}
      {!loading && !error && <FlightList flights={flights} />}
    </div>
  );
}
