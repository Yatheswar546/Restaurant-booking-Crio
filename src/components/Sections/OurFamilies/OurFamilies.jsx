import React from "react";
import "./OurFamilies.css";

import restaurantLogo from "../../../assets/restaurant-logo.png";
import tickIcon from "../../../assets/tick-blue.png";

function OurFamilies() {
  const features = [
    "Easy Online Booking",
    "Explore All Restaurants Nearby",
    "Hassle-Free Reservations"
  ];

  return (
    <section className="our-families-section">
      <div className="our-families-container">

        {/* Left Side: Restaurant Logo */}
        <div className="our-families-logo">
          <img
            src={restaurantLogo}
            alt="Restaurant Food and Drinks"
          />
        </div>

        {/* Right Side: Restaurant Information */}
        <div className="our-families-content">

          <h3 className="experience-heading">
            Experience the food
          </h3>

          <h2 className="reservation-heading">
            <span className="table-text">Table</span>{" "}
            <span className="reservation-text">Reservation</span>
          </h2>

          <p className="reservation-description">
            Discover amazing restaurants and enjoy your favourite
            food with a seamless online table reservation experience.
            Find the perfect dining destination and book your table
            effortlessly.
          </p>

          <ul className="reservation-features">
            {features.map((feature, index) => (
              <li key={index}>
                <img src={tickIcon} alt="" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </section>
  );
}

export default OurFamilies;
