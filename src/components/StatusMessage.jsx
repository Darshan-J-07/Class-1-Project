function StatusMessage({ loading, error }) {
    if (loading) {
        return <p className="status-msg">⏳ Fetching weather data...</p>;
    }
    if (error) {
        return <p className="status-msg error">❌ {error}</p>;
    }
    return null;
}

export default StatusMessage;
