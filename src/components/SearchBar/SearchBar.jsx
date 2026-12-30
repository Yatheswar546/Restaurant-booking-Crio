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

  useEffect(() => {
    const fetchStates = async () => {
      try {
        setLoadingStates(true);
        setError("");
        const data = await getStates();
        setStates(data);
      } catch (err) {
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
        setError("Unable to load cities. Please try again.");
      } finally {
        setLoadingCities(false);
      }
    };

    fetchCities();
  }, [selectedState]);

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
      <div className="search-field" id="state">
        <span className="search-field-icon">⌖</span>
        <select
          id="stateSelect"
          value={selectedState}
          onChange={(event) => setSelectedState(event.target.value)}
          disabled={loadingStates}
          required
        >
          <option value="">
            {loadingStates ? "Loading states..." : "Choose State"}
          </option>
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </div>

      <div className="search-field" id="city">
        <span className="search-field-icon">⌕</span>
        <select
          id="citySelect"
          value={selectedCity}
          onChange={(event) => setSelectedCity(event.target.value)}
          disabled={!selectedState || loadingCities}
          required
        >
          <option value="">
            {loadingCities ? "Loading cities..." : "Choose City"}
          </option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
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
