import { useState, useEffect } from "react";
import Header from "./components/Header";
import Suggestion from "./components/Suggestion";
import HabitInput from "./components/HabitInput";
import HabitList from "./components/HabitList";

const MICRO_HABITS = [
  {
    habit: "Turn off lights when not in use",
    impact: "Reduces energy waste and lowers carbon emissions.",
  },
  {
    habit: "Carry a reusable water bottle",
    impact: "Prevents ~150 plastic bottles per year from landfills.",
  },
  {
    habit: "Avoid single-use plastic today",
    impact: "Cuts down long-lasting plastic pollution.",
  },
];

const theme = {
  light: {
    background: "#f9fdf9",
    card: "#e9f7ef",
    text: "#1a202c",
    subText: "#4a5568",
    border: "#d1d5db",
    button: "#2f855a",
  },
  dark: {
    background: "#0f172a",
    card: "#1e293b",
    text: "#f8fafc",
    subText: "#cbd5f5",
    border: "#334155",
    button: "#38a169",
  },
};

function App() {
  const [habit, setHabit] = useState("");
  const [logs, setLogs] = useState(() => JSON.parse(localStorage.getItem("logs")) || []);
  const [points, setPoints] = useState(() => JSON.parse(localStorage.getItem("points")) || 0);
  const [activeDays, setActiveDays] = useState(() => JSON.parse(localStorage.getItem("activeDays")) || []);
  const [darkMode, setDarkMode] = useState(() => JSON.parse(localStorage.getItem("darkMode")) || false);

  const today = new Date().toDateString();
  const level = Math.floor(activeDays.length / 7) + 1;
  const suggestion = MICRO_HABITS[activeDays.length % MICRO_HABITS.length];
  const currentTheme = darkMode ? theme.dark : theme.light;

  useEffect(() => {
    localStorage.setItem("logs", JSON.stringify(logs));
    localStorage.setItem("points", JSON.stringify(points));
    localStorage.setItem("activeDays", JSON.stringify(activeDays));
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [logs, points, activeDays, darkMode]);

  const addLog = () => {
    if (!habit.trim()) return;

    if (!activeDays.includes(today)) {
      setActiveDays([...activeDays, today]);
      setPoints(points + 20);
    }

    setLogs([...logs, { text: habit }]);
    setHabit("");
  };

  return (
    <div
      style={{
        background: currentTheme.background,
        color: currentTheme.text,
        maxWidth: "420px",
        margin: "40px auto",
        padding: "20px",
        borderRadius: "14px",
        fontFamily: "sans-serif",
      }}
    >
      <Header
        level={level}
        points={points}
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
        theme={currentTheme}
      />

      <Suggestion {...suggestion} theme={currentTheme} />

      <HabitInput
        habit={habit}
        setHabit={setHabit}
        onAdd={addLog}
        theme={currentTheme}
      />

      <HabitList logs={logs} setLogs={setLogs} theme={currentTheme} />

      <p style={{ textAlign: "center", fontSize: "13px", color: currentTheme.subText }}>
        Small actions done consistently create real environmental change.
      </p>
    </div>
  );
}

export default App;
