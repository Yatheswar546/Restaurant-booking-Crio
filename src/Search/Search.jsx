import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Navbar from "../components/NavBar/NavBar";
import SearchBar from "../components/SearchBar/SearchBar";
import { getRestaurants } from "../services/restaurantApi";
import BookingModal from "../components/BookingModal/BookingModal";
import DownloadApp from "../components/Sections/DownloadApp/DownloadApp";
import Footer from "../components/Footer/Footer";

import restaurantImage from "../assets/restaurant.png";
import offerImage from "../assets/restoffer2.png";

import "./Search.css";

function Search() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedState = location.state?.state;
  const selectedCity = location.state?.city;

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    if (!selectedState || !selectedCity) {
      navigate("/", { replace: true });
      return;
    }

    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getRestaurants(selectedState, selectedCity);
        setRestaurants(data);
      } catch (err) {
        console.error("Restaurant fetching failed:", err);
        setError("Unable to load restaurants. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [selectedState, selectedCity, navigate]);

  const handleBooking = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setShowBookingModal(true);
  };

  return (
    <div className="search-page">
      <Navbar />

      <section className="search-hero-section">
        <div className="search-hero-box">
          <SearchBar />
        </div>
      </section>

      <main className="search-container">
        {selectedCity && (
          <h1>
            {restaurants.length} restaurants available in {selectedCity}
          </h1>
        )}

        <p className="search-subtitle">
          Find the perfect restaurant and book your table online.
        </p>

        {loading && (
          <div className="loading-container">
            <div className="loader"></div>
            <p>Finding the best restaurants for you...</p>
            <p>Please wait while we retrieve the results.</p>
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="search-results-layout">
            <div className="restaurant-list">
              {restaurants.length === 0 ? (
                <p className="no-results">
                  No restaurants found in {selectedCity}.
                </p>
              ) : (
                restaurants.map((restaurant, index) => (
                  <div
                    className="restaurant-card"
                    key={`${restaurant.restaurantName}-${index}`}
                  >
                    <div className="restaurant-card-image">
                      <img src={restaurantImage} alt="Restaurant" />
                    </div>

                    <div className="restaurant-info">
                      <h3>{restaurant.restaurantName}</h3>

                      <p>
                        {restaurant.city}, {restaurant.state}
                      </p>

                      <p>{restaurant.address}</p>

                      <p className="restaurant-free">FREE Reservation Fee</p>

                      <p className="restaurant-rating">
                        ⭐ {restaurant.rating}/5
                      </p>
                    </div>

                    <div className="restaurant-card-action">
                      <button
                        type="button"
                        className="booking-button"
                        onClick={() => handleBooking(restaurant)}
                      >
                        Book FREE Reservation
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <aside className="search-offer">
              <img src={offerImage} alt="Restaurant promotional offer" />
            </aside>
          </div>
        )}

        {showBookingModal && selectedRestaurant && (
          <BookingModal
            restaurant={selectedRestaurant}
            onClose={() => {
              setShowBookingModal(false);
              setSelectedRestaurant(null);
            }}
          />
        )}
      </main>

      <DownloadApp />
      <Footer />
    </div>
  );
}

export default Search;
