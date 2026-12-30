import React, { useState } from "react";
import IconCard from "../IconCard/IconCard";
import "./HeroServices.css";

import locationIcon from "../../assets/location-icon.png";
import menuIcon from "../../assets/menu-icon.png";
import reservationIcon from "../../assets/reservation-icon.png";
import serviceIcon from "../../assets/service-icon.png";
import specialIcon from "../../assets/special-icon.png";

function HeroServices() {
  const [selectedService, setSelectedService] = useState(2);

  const services = [
    { icon: locationIcon, title: "Location" },
    { icon: menuIcon, title: "Reservations" },
    { icon: reservationIcon, title: "Reservations" },
    { icon: serviceIcon, title: "Services" },
    { icon: specialIcon, title: "Special Suites" },
  ];

  return (
    <section className="hero-services">
      <h3 className="hero-services-heading">You may be looking for</h3>

      <div className="hero-services-container">
        {services.map((service, index) => (
          <IconCard
            key={index}
            icon={service.icon}
            title={service.title}
            active={selectedService === index}
            onClick={() => setSelectedService(index)}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroServices;
