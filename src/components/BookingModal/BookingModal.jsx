import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BookingModal.css";

// Get today's date in local YYYY-MM-DD format
const getLocalDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Available reservation slots
const timeSlots = {
  Morning: ["09:00 AM", "10:00 AM", "11:00 AM"],
  Afternoon: ["12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM"],
  Evening: ["06:00 PM", "07:00 PM", "08:00 PM"]
};

function BookingModal({ restaurant, onClose }) {
  const navigate = useNavigate();

  const today = getLocalDate(new Date());

  const lastDate = new Date();
  lastDate.setDate(lastDate.getDate() + 7);
  const maxDate = getLocalDate(lastDate);

  const [bookingDate, setBookingDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [error, setError] = useState("");

  const handleConfirmBooking = () => {
    setError("");

    if (!bookingDate) {
      setError("Please select a reservation date.");
      return;
    }

    if (bookingDate < today || bookingDate > maxDate) {
      setError("Please select a date within the next 7 days.");
      return;
    }

    if (!selectedTime) {
      setError("Please select an available time slot.");
      return;
    }

    const newBooking = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      restaurantName: restaurant.restaurantName,
      address: restaurant.address,
      city: restaurant.city,
      state: restaurant.state,
      rating: restaurant.rating,
      bookingDate: bookingDate,
      bookingTime: selectedTime,
      createdAt: new Date().toISOString()
    };

    try {
      const existingBookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
      );

      if (!Array.isArray(existingBookings)) {
        throw new Error("Invalid booking data");
      }

      existingBookings.push(newBooking);

      localStorage.setItem(
        "bookings",
        JSON.stringify(existingBookings)
      );

      onClose();
      navigate("/my-bookings");
    } catch (err) {
      console.error("Booking save failed:", err);
      setError("Unable to save your booking. Please try again.");
    }
  };

  return (
    <div className="booking-overlay" onClick={onClose}>
      <div
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="booking-header">
          <h2 id="booking-title">Book Your Table</h2>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label="Close booking modal"
          >
            &times;
          </button>
        </div>

        <div className="booking-restaurant-info">
          <h3>{restaurant.restaurantName}</h3>
          <p>{restaurant.address}</p>
          <p>
            ⭐ {restaurant.rating}/5
          </p>
        </div>

        <div className="booking-date-section">
          <p>Today</p>

          <label htmlFor="bookingDate">
            Select Reservation Date
          </label>

          <input
            type="date"
            id="bookingDate"
            value={bookingDate}
            min={today}
            max={maxDate}
            onChange={(event) => {
              setBookingDate(event.target.value);
              setSelectedTime("");
              setError("");
            }}
          />

          <small>
            Reservations are available from today through the next 7 days.
          </small>
        </div>

        <div className="time-slots-section">
          <h3>Available Time Slots</h3>

          {Object.entries(timeSlots).map(([period, slots]) => (
            <div className="time-period" key={period}>
              <p>{period}</p>

              <div className="time-slot-list">
                {slots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    className={`time-slot ${
                      selectedTime === slot ? "selected" : ""
                    }`}
                    onClick={() => {
                      setSelectedTime(slot);
                      setError("");
                    }}
                    aria-pressed={selectedTime === slot}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {error && (
          <p className="booking-error" role="alert">
            {error}
          </p>
        )}

        <div className="booking-actions">
          <button
            type="button"
            className="cancel-booking-button"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className="confirm-booking-button"
            onClick={handleConfirmBooking}
          >
            Confirm Reservation
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingModal;
