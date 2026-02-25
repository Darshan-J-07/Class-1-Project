import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [temperature, setTemperature] = useState(null);
  const [condition, setCondition] = useState("");
  const [icon, setIcon] = useState("");
  const [unit, setUnit] = useState("C"); // "C" or "F"
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  const API_KEY = "25e5a608a3e5ac7521143c117de3e744";

  function fetchWeather(searchCity) {
    const target = searchCity || city;
    if (!target.trim()) return;

    setLoading(true);
    setError("");
    setTemperature(null);
    setCondition("");
    setIcon("");

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${target}&appid=${API_KEY}&units=metric`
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

  function handleKeyDown(e) {
    if (e.key === "Enter") fetchWeather();
  }

  function displayTemp() {
    if (temperature === null) return null;
    if (unit === "C") return `${temperature.toFixed(1)} °C`;
    return `${((temperature * 9) / 5 + 32).toFixed(1)} °F`;
  }

  return (
    <div className="app">
      <h1>Weather</h1>

      {/* Search */}
      <div className="search-row">
        <input
          type="text"
          placeholder="Enter city name…"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={() => fetchWeather()}>Search</button>
      </div>

      {/* Unit toggle */}
      <div className="toggle-row">
        <button
          className={`unit-btn ${unit === "C" ? "active" : ""}`}
          onClick={() => setUnit("C")}
        >
          °C
        </button>
        <button
          className={`unit-btn ${unit === "F" ? "active" : ""}`}
          onClick={() => setUnit("F")}
        >
          °F
        </button>
      </div>

      {/* States */}
      {loading && <p className="status-msg">Loading…</p>}
      {error && <p className="status-msg error">{error}</p>}

      {/* Weather card */}
      {temperature !== null && !loading && (
        <div className="weather-card">
          <p className="city-name">{city}</p>
          {icon && (
            <img
              src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
              alt={condition}
              className="weather-icon"
            />
          )}
          <p className="temp">{displayTemp()}</p>
          <p className="condition">{condition}</p>
        </div>
      )}

      {/* Search history */}
      {history.length > 0 && (
        <div className="history">
          <p className="history-label">Recent searches</p>
          <div className="history-chips">
            {history.map((c) => (
              <button
                key={c}
                className="chip"
                onClick={() => {
                  setCity(c);
                  fetchWeather(c);
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;