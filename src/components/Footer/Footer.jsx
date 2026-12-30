import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

import FooterLink from "./FooterLink";

import restaurantLogo from "../../assets/restaurant-logo.png";
import facebookIcon from "../../assets/fb.png";
import twitterIcon from "../../assets/twitter.png";
import youtubeIcon from "../../assets/yt.png";
import pinterestIcon from "../../assets/pinterest.png";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Column 1: Logo and Social Media */}
        <div className="footer-brand-column">
          <Link to="/" className="footer-logo-link">
            <img
              src={restaurantLogo}
              alt="Restaurant Reservation"
              className="footer-logo"
            />
          </Link>

          <div className="footer-social-icons">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <img src={facebookIcon} alt="" />
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
            >
              <img src={twitterIcon} alt="" />
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <img src={youtubeIcon} alt="" />
            </a>

            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
            >
              <img src={pinterestIcon} alt="" />
            </a>
          </div>

          <p className="footer-copyright">
            © {new Date().getFullYear()} Restaurant Reservation. All rights
            reserved.
          </p>
        </div>

        {/* Column 2: Explore */}
        <div className="footer-links-column">
          <h3>Explore</h3>

          <ul>
            <FooterLink to="/">Home</FooterLink>
            <FooterLink to="/">Find Restaurants</FooterLink>
            <FooterLink to="/">Locations</FooterLink>
            <FooterLink to="/">Special Offers</FooterLink>
          </ul>
        </div>

        {/* Column 3: Quick Links */}
        <div className="footer-links-column">
          <h3>Quick Links</h3>

          <ul>
            <FooterLink to="/">About Us</FooterLink>
            <FooterLink to="/">Reservations</FooterLink>
            <FooterLink to="/my-bookings">My Bookings</FooterLink>
            <FooterLink to="/">Frequently Asked Questions</FooterLink>
          </ul>
        </div>

        {/* Column 4: Support */}
        <div className="footer-links-column">
          <h3>Support</h3>

          <ul>
            <FooterLink to="/">Contact Us</FooterLink>
            <FooterLink to="/">Help Center</FooterLink>
            <FooterLink to="/">Privacy Policy</FooterLink>
            <FooterLink to="/">Terms & Conditions</FooterLink>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
