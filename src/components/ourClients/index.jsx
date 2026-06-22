import React from "react";
import "./client.css";

export default function OutClient() {
  return (
    <div>
      <div className="clientWrapper">
        <p className="clientHeading">Our Clients</p>
        <p className="client-description">
          We have been working with some Fortune 500+ clients
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "41px",
          }}
        >
          <img src="/client1.svg" alt="client1" className="clientImage" />
          <img src="/client2.svg" alt="client1" className="clientImage" />
          <img src="/client3.svg" alt="client1" className="clientImage" />
          <img src="/client4.svg" alt="client1" className="clientImage" />
          <img src="/client5.svg" alt="client1" className="clientImage" />
          <img src="/client6.svg" alt="client1" className="clientImage" />
          <img src="/client3.svg" alt="client1" className="clientImage" />
        </div>
      </div>
    </div>
  );
}
