import { useState } from "react";
import "./App.css";

import AppHeader from "./components/AppHeader";
import SearchBar from "./components/SearchBar";
import UnitToggle from "./components/UnitToggle";
import StatusMessage from "./components/StatusMessage";
import WeatherCard from "./components/WeatherCard";
import SearchHistory from "./components/SearchHistory";

function App() {
  const [city, setCity] = useState("");
  const [temperature, setTemperature] = useState(null);
  const [condition, setCondition] = useState("");
  const [icon, setIcon] = useState("");
  const [unit, setUnit] = useState("C"); // "C" or "F"
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  function fetchWeather(searchCity) {
    const target = searchCity || city;
    if (!target.trim()) return;
    if (!API_KEY) {
      setError("Configure the OpenWeather API key to search.");
      return;
    }

    setLoading(true);
    setError("");
    setTemperature(null);
    setCondition("");
    setIcon("");

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(target.trim())}&appid=${encodeURIComponent(API_KEY)}&units=metric`
    )
      .then((res) => {
        if (!res.ok) throw new Error("City not found");
        return res.json();
      })
      .then((data) => {
        setTemperature(data.main.temp);
        setCondition(data.weather[0].description);
        setIcon(data.weather[0].icon);
        setLoading(false);
        // Save to history (no duplicates, max 5)
        setHistory((prev) => {
          const name = data.name;
          const filtered = prev.filter(
            (c) => c.toLowerCase() !== name.toLowerCase()
          );
          return [name, ...filtered].slice(0, 5);
        });
        setCity(data.name);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }

  function handleHistorySelect(selectedCity) {
    setCity(selectedCity);
    fetchWeather(selectedCity);
  }

  return (
    <div className="app">
      <AppHeader />

      <SearchBar city={city} setCity={setCity} onSearch={() => fetchWeather()} />

      <UnitToggle unit={unit} setUnit={setUnit} />

      <StatusMessage loading={loading} error={error} />

      {temperature !== null && !loading && (
        <WeatherCard
          city={city}
          temperature={temperature}
          condition={condition}
          icon={icon}
          unit={unit}
        />
      )}

      <SearchHistory history={history} onSelect={handleHistorySelect} />
    </div>
  );
}

export default App;