import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import FlightContext from "../context/FlightContext";

export default function FlightDetails() {
  const { id } = useParams();
  const { state } = useContext(FlightContext);

  const flight = state.flights.find((f) => f.id === Number(id));

  if (!flight) {
    return (
      <h2
        style={{
          textAlign: "center",
          color: "#d63031",
          marginTop: 40,
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        Flight Not Found
      </h2>
    );
  }

  return (
    <div
      style={{
        padding: 25,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "70%",
          background: "rgba(255,255,255,0.95)",
          padding: 30,
          borderRadius: 20,
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(200,200,200,0.4)",
          textAlign: "center",
        }}
      >
        <img
          src={flight.img}
          alt={flight.name}
          style={{
            width: 350,
            height: 230,
            objectFit: "contain",
            borderRadius: 12,
            marginBottom: 15,
          }}
        />

        <h2
          style={{
            color: "#0b53be",
            fontSize: 30,
            fontWeight: 700,
            marginTop: 10,
          }}
        >
          {flight.name}
        </h2>

        <p style={{ fontSize: 18, color: "#444" }}>
          <b>Route:</b> {flight.route}
        </p>

        <p
          style={{
            fontSize: 20,
            margin: "10px 0",
            color: "#0b53be",
            fontWeight: 700,
          }}
        >
          <b>Price:</b> {flight.price}
        </p>

        <Link
          to="/"
          style={{
            display: "inline-block",
            marginTop: 15,
            padding: "12px 18px",
            background: "#0b53be",
            color: "white",
            fontWeight: 600,
            borderRadius: 12,
            textDecoration: "none",
          }}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
