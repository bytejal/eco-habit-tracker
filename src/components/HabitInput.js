function HabitInput({ habit, setHabit, onAdd, theme }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <input
        value={habit}
        onChange={(e) => setHabit(e.target.value)}
        placeholder="What eco-friendly habit did you follow today?"
        style={{
          flex: 1,
          padding: "10px",
          borderRadius: "8px",
          border: `1px solid ${theme.border}`,
          background: theme.background,
          color: theme.text,
        }}
      />
      <button
        onClick={onAdd}
        style={{
          padding: "10px 16px",
          borderRadius: "8px",
          border: "none",
          background: theme.button,
          color: "white",
          cursor: "pointer",
        }}
      >
        Log
      </button>
    </div>
  );
}

export default HabitInput;
