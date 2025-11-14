import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import WeatherData from "./components/WeatherData";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = import.meta.env.VITE_API_KEY;
  const API_URL = `https://api.openweathermap.org/data/2.5/weather`;
  //const units = "";

  async function fetchWeather(city) {
    setLoading(true);
    setError("");
    try {
      const url = `${API_URL}?q=${city}&units=metric&appid=${API_KEY}`;
      const resp = await axios.get(url);
      //console.log(resp.data);
      setWeather(resp.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("City not found.Please enter a valid city.");
      } else {
        setError(err);
        console.log(err);
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  async function fetchWeatherByCoords(lat, lon) {
    setLoading(true);
    setError("");
    try {
      const url = `${API_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
      const resp = await axios.get(url);
      setWeather(resp.data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let gotLocation = false;

    // Start timeout fallback
    const timeout = setTimeout(() => {
      if (!gotLocation) {
        console.log("Location request timed out. Using default city.");
        fetchWeather("New York");
      }
    }, 5000); // 5 seconds max wait

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          gotLocation = true;
          clearTimeout(timeout);
          fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
        },
        (err) => {
          gotLocation = true;
          clearTimeout(timeout);
          console.warn("Location failed. Using fallback city.");
          fetchWeather("New York");
        },
        { timeout: 8000 }
      );
    } else {
      clearTimeout(timeout);
      fetchWeather("New York");
    }
  }, []);

  return (
    <div>
      <Navbar fetchWeather={fetchWeather} />
      <hr className="mt-5 ml-3 mr-5 border-t-2 border-blue-100" />
      <WeatherData error={error} weather={weather} />
    </div>
  );
}

export default App;
