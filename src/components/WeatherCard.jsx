function WeatherCard({ city, temperature, condition, icon, unit }) {
    const displayTemp =
        unit === "C"
            ? `${Math.round(temperature)}°C`
            : `${Math.round((temperature * 9) / 5 + 32)}°F`;

    return (
        <div className="weather-card">
            <p className="city-name">{city}</p>
            <img
                className="weather-icon"
                src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                alt={condition}
            />
            <p className="temp">{displayTemp}</p>
            <p className="condition">{condition}</p>
        </div>
    );
}

export default WeatherCard;
