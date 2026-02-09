function Suggestion({ habit, impact, theme }) {
  return (
    <div
      style={{
        background: theme.card,
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "20px",
      }}
    >
      <p style={{ fontSize: "12px", color: theme.subText }}>MICRO HABIT OF THE DAY</p>
      <p style={{ fontWeight: "600", color: theme.text }}>{habit}</p>
      <p style={{ color: theme.subText }}>{impact}</p>
    </div>
  );
}

export default Suggestion;
