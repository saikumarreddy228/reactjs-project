import React from "react";
import airplane from "../assets/airplane.png";  // Your image

export default function About() {
  return (
    <>
      {/* CSS INSIDE REACT FILE */}
      <style>{`
        .about-page {
          width: 100%;
          height: 100vh;
          background-image: url(${airplane});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .about-overlay {
          background: rgba(0, 0, 0, 0.55);
          padding: 40px;
          border-radius: 15px;
          text-align: center;
          color: #fff;
          max-width: 700px;
          backdrop-filter: blur(4px);
        }

        .about-overlay h1 {
          font-size: 48px;
          margin-bottom: 15px;
        }

        .about-overlay p {
          font-size: 18px;
          line-height: 1.6;
        }
      `}</style>

      <div className="about-page">
        <div className="about-overlay">
          <h1>About Us</h1>
          <p>
            Smart Flight Dashboard helps travelers explore destinations,
            compare flights, and book tickets easily. Our mission is to make
            travel planning smooth, fast, and stress-free.
          </p>
        </div>
      </div>
    </>
  );
}
