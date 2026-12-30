import React, { useEffect, useState } from "react";

import Navbar from "../components/NavBar/NavBar";
import DownloadApp from "../components/Sections/DownloadApp/DownloadApp";
import Footer from "../components/Footer/Footer";

import restaurantImage from "../assets/restaurant.png";
import offerImage from "../assets/restoffer1.png";

import "./MyBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  useEffect(() => {
    const loadBookings = () => {
      try {
        const savedBookings = JSON.parse(
          localStorage.getItem("bookings") || "[]"
        );

        if (!Array.isArray(savedBookings)) {
          throw new Error("Invalid booking data");
        }

        setBookings(savedBookings);
      } catch (err) {
        console.error("Unable to retrieve bookings:", err);
        setError("Unable to load your bookings.");
      }
    };

    loadBookings();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "Date unavailable";

    const [year, month, day] = dateString.split("-");

    const date = new Date(Number(year), Number(month) - 1, Number(day));

    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleSearch = (event) => {
    event.preventDefault();
    setSubmittedSearch(searchTerm.trim());
  };

  const filteredBookings = bookings.filter((booking) =>
    (booking.restaurantName || "")
      .toLowerCase()
      .includes(submittedSearch.toLowerCase())
  );

  return (
    <div className="my-bookings-page">
      <Navbar />

      {/* Blue My Bookings Header */}
      <section className="bookings-hero-section">
        <div className="bookings-hero-container">
          <h1>My Bookings</h1>

          <form className="bookings-search-form" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search by Restaurant Name"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            <button type="submit">
              <span>⌕</span> Search
            </button>
          </form>
        </div>
      </section>

      {/* Booking Results */}
      <main className="my-bookings-container">
        <div className="bookings-results-layout">
          <div className="bookings-list">
            {error && (
              <p className="bookings-error" role="alert">
                {error}
              </p>
            )}

            {!error && bookings.length === 0 && (
              <div className="empty-bookings">
                <h2>No Bookings Yet</h2>
                <p>You haven't made any restaurant reservations yet.</p>
                <a href="/" className="explore-button">
                  Explore Restaurants
                </a>
              </div>
            )}

            {!error && bookings.length > 0 && (
              <>
                {filteredBookings.length === 0 ? (
                  <div className="empty-bookings">
                    <h2>No Matching Bookings</h2>
                    <p>
                      We couldn't find a restaurant matching "{submittedSearch}
                      ".
                    </p>
                    <button
                      className="explore-button"
                      onClick={() => {
                        setSearchTerm("");
                        setSubmittedSearch("");
                      }}
                    >
                      Clear Search
                    </button>
                  </div>
                ) : (
                  filteredBookings.map((booking, index) => (
                    <div className="booking-card" key={booking.id || index}>
                      <div className="booking-card-image">
                        <img src={restaurantImage} alt="Restaurant" />
                      </div>

                      <div className="booking-details">
                        <h3>{booking.restaurantName}</h3>

                        <p>
                          {booking.city}, {booking.state}
                        </p>

                        <p>{booking.address}</p>

                        <p className="booking-free">FREE Reservation Fee</p>

                        <p>⭐ {booking.rating}/5</p>

                        <p>
                          <strong>Reservation Date:</strong>{" "}
                          {formatDate(booking.bookingDate)}
                        </p>

                        <p>
                          <strong>Reservation Time:</strong>{" "}
                          {booking.bookingTime}
                        </p>
                      </div>

                      <div className="booking-card-status">
                        <span className="booking-status">Confirmed</span>
                      </div>
                    </div>
                  ))
                )}
              </>
            )}
          </div>

          {/* Right Promotional Image */}
          <aside className="bookings-offer">
            <img src={offerImage} alt="Restaurant promotional offer" />
          </aside>
        </div>
      </main>

      <DownloadApp />
      <Footer />
    </div>
  );
}

export default MyBookings;
