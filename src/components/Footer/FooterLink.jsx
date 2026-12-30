import React from "react";
import { Link } from "react-router-dom";

function FooterLink({ to = "/", children }) {
  return (
    <li className="footer-link-item">
      <Link to={to} className="footer-link">
        {children}
      </Link>
    </li>
  );
}

export default FooterLink;
