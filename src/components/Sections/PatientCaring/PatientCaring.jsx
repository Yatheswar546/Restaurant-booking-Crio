import React from "react";
import "./PatientCaring.css";

import restaurantTeam from "../../../assets/restaurant-team.png";

function PatientCaring() {
  return (
    <section className="patient-caring-section">
      <div className="patient-caring-container">
        {/* Left Side Content */}
        <div className="patient-caring-content">
          <h3 className="patient-caring-subheading">
            EXPERIENCE THE JOY OF DINING
          </h3>

          <h2 className="patient-caring-heading">Table Booking</h2>

          <p className="patient-caring-description">
            Make your dining experience memorable with easy online restaurant
            reservations. Discover your favourite restaurants, choose your
            preferred date and time, and reserve your table effortlessly.
          </p>
        </div>

        {/* Right Side Image */}
        <div className="patient-caring-image">
          <img src={restaurantTeam} alt="Restaurant team" />
        </div>
      </div>
    </section>
  );
}

export default PatientCaring;
