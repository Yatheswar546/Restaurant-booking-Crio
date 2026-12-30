import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./NavBar.module.css";

import restaurantLogo from "../../assets/restaurant-logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      {/* Top Announcement Bar */}
      <div className={styles.topBar}>
        <p>
          Welcome to Restaurant Reservation. Book your favourite table online!
        </p>
      </div>

      {/* Main Navigation */}
      <nav className={styles.navbar}>
        {/* Logo */}
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          <img src={restaurantLogo} alt="Restaurant Reservation" />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Links */}
        <div
          className={`${styles.navLinks} ${
            menuOpen ? styles.navLinksOpen : ""
          }`}
        >
          <Link to="/" onClick={closeMenu}>
            Find Restaurants
          </Link>

          <a href="/#locations" onClick={closeMenu}>
            Locations
          </a>

          <Link to="/my-bookings" onClick={closeMenu}>
            Reservations
          </Link>

          <a href="/#offers" onClick={closeMenu}>
            Special Menu
          </a>

          <a href="/#services" onClick={closeMenu}>
            Restaurant Management Software
          </a>

          <a href="/#services" onClick={closeMenu}>
            Services
          </a>
        </div>

        {/* My Booking Button */}
        <div className={styles.bookingButton}>
          <Link to="/my-bookings">My Booking</Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
