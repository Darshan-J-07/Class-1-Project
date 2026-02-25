function UnitToggle({ unit, setUnit }) {
    return (
        <div className="toggle-row">
            <button
                className={`unit-btn${unit === "C" ? " active" : ""}`}
                onClick={() => setUnit("C")}
            >
                °C
            </button>
            <button
                className={`unit-btn${unit === "F" ? " active" : ""}`}
                onClick={() => setUnit("F")}
            >
                °F
            </button>
        </div>
    );
}

export default UnitToggle;
