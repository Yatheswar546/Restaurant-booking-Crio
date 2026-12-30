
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

  useEffect(() => {
    const fetchStates = async () => {
      try {
        setLoadingStates(true);
        setError("");

        const data = await getStates();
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

  const handleStateSelect = (state) => {
    setSelectedState(state);
    setSelectedCity("");
    setShowStates(false);
    setShowCities(false);
    setError("");
  };

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setShowCities(false);
    setError("");
  };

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
    <form className="restaurant-search-form" onSubmit={handleSearch}>
      <div
        className="search-field custom-dropdown"
        id="state"
      >
        <span className="search-field-icon">⌖</span>

        <button
          type="button"
          className="dropdown-trigger"
          onClick={() => {
            if (!loadingStates) {
              setShowStates((previous) => !previous);
              setShowCities(false);
            }
          }}
          aria-expanded={showStates}
        >
          {loadingStates
            ? "Loading states..."
            : selectedState || "Choose State"}
          <span className="dropdown-arrow">▾</span>
        </button>

        {showStates && (
          <ul className="dropdown-options">
            {states.map((state) => (
              <li
                key={state}
                onClick={() => handleStateSelect(state)}
                role="option"
                aria-selected={selectedState === state}
              >
                {state}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div
        className={`search-field custom-dropdown ${
          !selectedState ? "dropdown-disabled" : ""
        }`}
        id="city"
      >
        <span className="search-field-icon">⌕</span>

        <button
          type="button"
          className="dropdown-trigger"
          disabled={!selectedState || loadingCities}
          onClick={() => {
            setShowCities((previous) => !previous);
            setShowStates(false);
          }}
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
                onClick={() => handleCitySelect(city)}
                role="option"
                aria-selected={selectedCity === city}
              >
                {city}
              </li>
            ))}
          </ul>
        )}
      </div>

      <button type="submit" id="searchBtn">
        <span>⌕</span> Search
      </button>

      {error && (
        <p className="search-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default SearchBar;
