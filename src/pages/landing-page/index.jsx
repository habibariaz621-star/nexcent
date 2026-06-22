import React from "react";
import Header from "../../components/header";
import "./hero-section.css";
import OutClient from "../../components/ourClients";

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
        <OutClient />
        <div style={{ background: "white", marginTop: "60px" }}>
          <p className="comunity-title">
            Manage your entire community in a single system
          </p>
          <p
            style={{ color: "#717171", textAlign: "center", marginTop: "8px" }}
          >
            Who is Nextcent suitable for?
          </p>
          <div className="management-card-wrapper">
            <div className="management-card">
              <div style={{ display: "flex", justifyContent: "center" }}>
                <img src="/membership.svg" />
              </div>
              <p className="membership-title">Membership Organisations</p>
              <p className="membership-description">
                Our membership management software provides full automation of
                membership renewals and payments
              </p>
            </div>
            <div className="management-card">
              <div style={{ display: "flex", justifyContent: "center" }}>
                <img src="/membership.svg" />
              </div>
              <p className="membership-title">Membership Organisations</p>
              <p className="membership-description">
                Our membership management software provides full automation of
                membership renewals and payments
              </p>
            </div>
            <div className="management-card">
              <div style={{ display: "flex", justifyContent: "center" }}>
                <img src="/membership.svg" />
              </div>
              <p className="membership-title">Membership Organisations</p>
              <p className="membership-description">
                Our membership management software provides full automation of
                membership renewals and payments
              </p>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "120px",
              padding: "90px 144px 0px 144px",
            }}
          >
            <div style={{ width: "441px" }}>
              <img src="/rafiki.png" alt="" />
            </div>
            <div style={{ width: "500px" }}>
              <p className="spending-ttile">
                The unseen of spending three years at Pixelgrade
              </p>
              <p className="spending-description">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit
                amet justo ipsum. Sed accumsan quam vitae est varius fringilla.
                Pellentesque placerat vestibulum lorem sed porta. Nullam mattis
                tristique iaculis. Nullam pulvinar sit amet risus pretium
                auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus
                sem. Donec elementum pulvinar odio.
              </p>
              <button className="learn-more">Learn More</button>
            </div>
          </div>
        </div>
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "120px",
              marginTop: "40px",
              padding: "64px 144px 64px 144px",
              background: "#F5F7FA",
            }}
          >
            <div className="helping">
              <p
                style={{
                  fontSize: "36px",
                  fontWeight: "600",
                }}
              >
                Helping a local
              </p>
              <p
                style={{
                  fontSize: "36px",
                  fontWeight: "600",
                  color: "#4CAF4F",
                }}
              >
                business reinvent itself
              </p>
              <p style={{ color: "#18191F", marginTop: "8px" }}>
                We reached here with our hard work and dedication
              </p>
            </div>
            <div style={{ width: "540px" }}>
              <div
                style={{ display: "flex", alignItems: "center", gap: "30px" }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <img
                    src="/members.svg"
                    alt=""
                    style={{ height: "48px", width: "48px" }}
                  />
                  <div>
                    <p
                      style={{
                        color: "#4D4D4D",
                        fontWeight: "700",
                        fontSize: "28px",
                      }}
                    >
                      2,245,341
                    </p>
                    <p style={{ color: "#717171" }}>Members</p>
                  </div>
                </div>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <img
                    src="/hands.png"
                    alt=""
                    style={{ height: "48px", width: "48px" }}
                  />
                  <div>
                    <p
                      style={{
                        color: "#4D4D4D",
                        fontWeight: "700",
                        fontSize: "28px",
                      }}
                    >
                      46,328
                    </p>
                    <p style={{ color: "#717171" }}>Clubs</p>
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "30px",
                  marginTop: "40px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <img
                    src="/booking.png"
                    alt=""
                    style={{ height: "48px", width: "48px" }}
                  />
                  <div>
                    <p
                      style={{
                        color: "#4D4D4D",
                        fontWeight: "700",
                        fontSize: "28px",
                      }}
                    >
                      828,867
                    </p>
                    <p style={{ color: "#717171" }}>Event Bookings</p>
                  </div>
                </div>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <img
                    src="/payment.png"
                    alt=""
                    style={{ height: "48px", width: "48px" }}
                  />
                  <div>
                    <p
                      style={{
                        color: "#4D4D4D",
                        fontWeight: "700",
                        fontSize: "28px",
                      }}
                    >
                      1,926,436
                    </p>
                    <p style={{ color: "#717171" }}>Payments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "120px",
            padding: "90px 144px 0px 144px",
          }}
        >
          <div style={{ width: "441px" }}>
            <img src="/rafiki.png" alt="" />
          </div>
          <div style={{ width: "500px" }}>
            <p className="spending-ttile">
              How to design your site footer like we did
            </p>
            <p className="spending-description">
              Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
              augue nec tincidunt molestie, massa nunc varius arcu, at
              scelerisque elit erat a magna. Donec quis erat at libero ultrices
              mollis. In hac habitasse platea dictumst. Vivamus vehicula leo
              dui, at porta nisi facilisis finibus. In euismod augue vitae nisi
              ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla
              commodo faucibus efficitur quis massa. Praesent felis est, finibus
              et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus
              ipsum id gravida.
            </p>
            <button className="learn-more">Learn More</button>
          </div>
        </div>
        <div style={{ background: "#F5F7FA", padding: "32px 0px 32px 0px" }}>
          <p
            style={{
              width: "707px",
              color: "#263238",
              fontSize: "64px",
              fontWeight: "600",
              margin: "auto",
              textAlign: "center",
            }}
          >
            Pellentesque suscipit fringilla libero eu.
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "32px",
            }}
          >
            <button
              style={{
                background: "#4CAF4F",
                width: "178px",
                height: "52px",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                color: "white",
              }}
            >
              Get a Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
