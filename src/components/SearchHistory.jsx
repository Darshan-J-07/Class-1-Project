function SearchHistory({ history, onSelect }) {
    if (history.length === 0) return null;

    return (
        <div className="history">
            <p className="history-label">Recent Searches</p>
            <div className="history-chips">
                {history.map((item, index) => (
                    <button key={index} className="chip" onClick={() => onSelect(item)}>
                        {item}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SearchHistory;
