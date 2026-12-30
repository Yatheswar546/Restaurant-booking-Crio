import React from "react";

import SmSForm from "./SmsForm";
import "./DownloadApp.css";

import diningApp from "../../../assets/dining-app.png";
import downArrow from "../../../assets/down-arr.png";
import playStore from "../../../assets/playstore.png";
import appleLogo from "../../../assets/apple-logo.png";

function DownloadApp() {
  return (
    <section className="download-app-section">
      <div className="download-app-container">
        {/* Left Side: Mobile App Image */}
        <div className="download-app-image">
          <img src={diningApp} alt="Restaurant Booking mobile application" />
        </div>

        {/* Right Side: Download Information */}
        <div className="download-app-content">
          <div className="download-app-heading-wrapper">
            <h2 className="download-app-heading">
              <span className="download-text">Download the</span>
              <span className="restaurant-text">Restaurant Booking</span>
              <span className="app-text">App</span>
            </h2>

            <img src={downArrow} alt="" className="download-app-arrow" />
          </div>

          <SmSForm />

          {/* App Store Badges */}
          <div className="download-app-stores">
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Play Store"
            >
              <img src={playStore} alt="" />
              <span>Google Play</span>
            </a>

            <a
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Apple App Store"
            >
              <img src={appleLogo} alt="" />
              <span>App Store</span>
            </a>
          </div>
          
        </div>
      </div>
    </section>
  );
}

export default DownloadApp;
