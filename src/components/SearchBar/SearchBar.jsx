
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStates, getCities } from "../../services/restaurantApi";
import "./SearchBar.css";

function SearchBar() {
  const navigate = useNavigate();

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [error, setError] = useState("");

  const [showStates, setShowStates] = useState(false);
  const [showCities, setShowCities] = useState(false);

  // Fetch states when the component loads
  useEffect(() => {
    const fetchStates = async () => {
      try {
        setLoadingStates(true);
        setError("");

        const data = await getStates();

        console.log("States API response:", data);
        console.log("Texas available:", data.includes("Texas"));

        setStates(data);
      } catch (err) {
        console.error("Error loading states:", err);
        setError("Unable to load states. Please try again.");
      } finally {
        setLoadingStates(false);
      }
    };

    fetchStates();
  }, []);

  // Fetch cities whenever the selected state changes
  useEffect(() => {
    if (!selectedState) {
      setCities([]);
      setSelectedCity("");
      return;
    }

    const fetchCities = async () => {
      try {
        setLoadingCities(true);
        setError("");
        setCities([]);
        setSelectedCity("");

        const data = await getCities(selectedState);
        setCities(data);
      } catch (err) {
        console.error("Error loading cities:", err);
        setError("Unable to load cities. Please try again.");
      } finally {
        setLoadingCities(false);
      }
    };

    fetchCities();
  }, [selectedState]);

  // Handle state selection
  const handleStateSelect = (state) => {
    setSelectedState(state);
    setSelectedCity("");
    setShowStates(false);
    setShowCities(false);
    setError("");
  };

  // Handle city selection
  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setShowCities(false);
    setError("");
  };

  // Handle restaurant search
  const handleSearch = (event) => {
    event.preventDefault();

    if (!selectedState || !selectedCity) {
      setError("Please select both state and city.");
      return;
    }

    navigate("/search", {
      state: {
        state: selectedState,
        city: selectedCity,
      },
    });
  };

  return (
    <form
      className="restaurant-search-form"
      onSubmit={handleSearch}
    >
      {/* State Dropdown */}
      <div
        className="search-field custom-dropdown"
        id="state"
        onClick={() => {
          if (!loadingStates) {
            setShowStates((previous) => !previous);
            setShowCities(false);
          }
        }}
      >
        <span className="search-field-icon">⌖</span>

        <button
          type="button"
          className="dropdown-trigger"
          aria-expanded={showStates}
        >
          {loadingStates
            ? "Loading states..."
            : selectedState || "Choose State - Updated"}

          <span className="dropdown-arrow">▾</span>
        </button>

        {showStates && (
          <ul className="dropdown-options">
            {states.map((state) => (
              <li
                key={state}
                onClick={(event) => {
                  event.stopPropagation();
                  handleStateSelect(state);
                }}
                role="option"
                aria-selected={selectedState === state}
              >
                {state}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* City Dropdown */}
      <div
        className={`search-field custom-dropdown ${
          !selectedState ? "dropdown-disabled" : ""
        }`}
        id="city"
        onClick={() => {
          if (selectedState && !loadingCities) {
            setShowCities((previous) => !previous);
            setShowStates(false);
          }
        }}
      >
        <span className="search-field-icon">⌕</span>

        <button
          type="button"
          className="dropdown-trigger"
          disabled={!selectedState || loadingCities}
          aria-expanded={showCities}
        >
          {loadingCities
            ? "Loading cities..."
            : selectedCity || "Choose City"}

          <span className="dropdown-arrow">▾</span>
        </button>

        {showCities && (
          <ul className="dropdown-options">
            {cities.map((city) => (
              <li
                key={city}
                onClick={(event) => {
                  event.stopPropagation();
                  handleCitySelect(city);
                }}
                role="option"
                aria-selected={selectedCity === city}
              >
                {city}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Search Button */}
      <button
        type="submit"
        id="searchBtn"
      >
        <span>⌕</span> Search
      </button>

      {/* Error Message */}
      {error && (
        <p className="search-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default SearchBar;
