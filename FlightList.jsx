import React, { useContext } from "react";
import { Link } from "react-router-dom";
import FlightContext from "../context/FlightContext";

export default function FlightList() {
  const { state } = useContext(FlightContext);

  return (
    <div style={{ padding: 20 }}>
      <h2
        style={{
          color: "#0b53be",
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 20,
        }}
      >
        Available Flights
      </h2>

      <div
        style={{
          display: "flex",
          gap: 25,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {state.flights.map((flight) => (
          <div
            key={flight.id}
            style={{
              width: 240,
              padding: 18,
              borderRadius: 18,
              background: "rgba(255,255,255,0.92)",
              boxShadow: "0 8px 22px rgba(0,0,0,0.15)",
              border: "1px solid rgba(200,200,200,0.4)",
              backdropFilter: "blur(10px)",
              textAlign: "center",
              transition: "0.3s ease",
            }}
          >
            <img
              src={flight.img}
              alt={flight.name}
              style={{
                width: "100%",
                height: 130,
                objectFit: "contain",
                borderRadius: 12,
                marginBottom: 12,
              }}
            />

            <h3
              style={{
                fontSize: 20,
                color: "#222",
                margin: "10px 0",
                fontWeight: 600,
              }}
            >
              {flight.name}
            </h3>

            <p style={{ margin: 5, color: "#555", fontSize: 16 }}>
              {flight.route}
            </p>

            <p
              style={{
                margin: 5,
                color: "#0b53be",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              {flight.price}
            </p>

            <Link
              to={`/flight/${flight.id}`}
              style={{
                display: "inline-block",
                marginTop: 10,
                padding: "10px 14px",
                background: "#0b53be",
                color: "white",
                borderRadius: 10,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
