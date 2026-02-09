function Header({ level, points, darkMode, toggleDarkMode, theme }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
      <div>
        <h2 style={{ margin: 0, color: theme.text }}>Eco Habit Tracker 🌱</h2>
        <p style={{ margin: 0, color: theme.subText }}>Level {level}</p>
      </div>

      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <button
          onClick={toggleDarkMode}
          style={{ background: "none", border: "none", fontSize: "18px", cursor: "pointer" }}
        >
          {darkMode ? "🌙" : "☀️"}
        </button>
        ⭐ {points}
      </div>
    </div>
  );
}

export default Header;
