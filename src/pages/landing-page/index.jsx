import React from "react";
import Header from "../../components/header";
import "./hero-section.css";

export default function LandingPage() {
  return (
    <div>
      <div>
        <Header />
        <div className="hero-section">
          <div className="hero-section-content">
            <p className="hero-section-heading">
              Lessons and insights{" "}
              <span className="sub-heading"> from 8 years</span>
            </p>
            <p className="hero-section-description">
              Where to grow your business as a photographer: site or social
              media?
            </p>

            <button className="hero-section-button">Register</button>
          </div>
          <img
            src="/Illustration.png"
            alt="hero-section-illustration"
            className="hero-section-illustration"
          />
        </div>
      </div>
    </div>
  );
}
