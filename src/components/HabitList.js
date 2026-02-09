function HabitList({ logs, setLogs, theme }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <p style={{ fontWeight: "600" }}>Today & Past Logs</p>

      {logs.length === 0 && (
        <p style={{ color: theme.subText }}>No habits logged yet.</p>
      )}

      {logs.map((log, index) => (
        <div
          key={index}
          style={{
            background: theme.card,
            padding: "10px",
            borderRadius: "8px",
            marginBottom: "8px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>{log.text}</span>
          <button
            onClick={() => setLogs(logs.filter((_, i) => i !== index))}
            style={{
              border: "none",
              background: "none",
              color: "#ef4444",
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

export default HabitList;
