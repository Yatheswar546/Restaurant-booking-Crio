import React from "react";
import "./IconCard.css";

function IconCard({ icon, title, active, onClick }) {
  return (
    <div
      className={`icon-card ${active ? "active" : ""}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="icon-card-image">
        <img src={icon} alt={title} />
      </div>

      <p>{title}</p>
    </div>
  );
}

export default IconCard;
