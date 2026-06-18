import React from "react";
import "./header.css";

export default function Header() {
  return (
    <div>
      <div className="main-wrapper">
        <div className="header-wrapper">
          <img src="/Logo.svg" alt="logo" />
          <div className="navigation">
            <p className="navigation-link">Home</p>
            <p className="navigation-link">Service</p>
            <p className="navigation-link">Feature</p>
            <p className="navigation-link">Product</p>
            <p className="navigation-link">Testimonial</p>
            <p className="navigation-link">FAQ</p>
          </div>
          <div className="header-button-wrapper">
            <button className="login-button">Login</button>
            <button className="sigup-button">Sign up</button>
          </div>
        </div>
      </div>
    </div>
  );
}
