import axios from "axios";

const BASE_URL = "https://restaurantdata.onrender.com";

// 1. Fetch all available states
export const getStates = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/states`);
    return response.data;
  } catch (error) {
    console.error("Error fetching states:", error);
    throw error;
  }
};

// 2. Fetch cities based on selected state
export const getCities = async (state) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/cities/${encodeURIComponent(state)}`
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching cities:", error);
    throw error;
  }
};

// 3. Fetch restaurants based on selected state and city
export const getRestaurants = async (state, city) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/restaurants`,
      {
        params: {
          state,
          city
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching restaurants:", error);
    throw error;
  }
};
