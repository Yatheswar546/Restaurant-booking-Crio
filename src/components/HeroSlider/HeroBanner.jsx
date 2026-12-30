import React from "react";
import { Link } from "react-router-dom";

import "./HeroBanner.css";
import chefImage from "../../assets/chef.png";

function HeroBanner() {
  return (
    <section className="hero-banner-section">
      <div className="hero-banner-container">
        {/* Left Side Content */}
        <div className="hero-banner-content">
          <p className="hero-banner-subtitle">Skip the wait! Reserve Online</p>

          <h1 className="hero-banner-heading">
            Table <span>Reservation</span>
          </h1>

          <p className="hero-banner-description">
            Connect instantly with our platform to reserve tables at your
            favourite restaurants. Discover amazing dining experiences and enjoy
            hassle-free online reservations.
          </p>

          <Link to="/" className="hero-banner-button">
            Find Restaurants
          </Link>
        </div>

        {/* Right Side Chef Image */}
        <div className="hero-banner-image">
          <img src={chefImage} alt="Restaurant chef illustration" />
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
