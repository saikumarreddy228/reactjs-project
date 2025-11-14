import React from "react";
import TimerMessage from "../components/TimerMessage";

export default function Contact() {
  return (
    <div className="contact-container">
      
     <h1
  style={{
    textAlign: "center",
    fontSize: "38px",
    fontWeight: "700",
    background: "linear-gradient(90deg, #0b53be, #4a8cff)",
    WebkitBackgroundClip: "text",
    color: "transparent",
    letterSpacing: "1px",
    marginTop: 20,
    marginBottom: 20,
  }}
>
  Welcome To The Query Dashboard
</h1>

      <TimerMessage />

      <p
  style={{
    fontSize: "19px",
    margin: "8px 0",
    color: "#333",
    fontWeight: "500",
  }}
>
  📧 <span style={{ color: "#0b53be", fontWeight: "600" }}>Email:</span> support@smartflight.com
</p>

<p
  style={{
    fontSize: "19px",
    margin: "8px 0",
    color: "#333",
    fontWeight: "500",
  }}
>
  📞 <span style={{ color: "#0b53be", fontWeight: "600" }}>Phone:</span> +91 98765 43210
</p>

    </div>
  );
}
