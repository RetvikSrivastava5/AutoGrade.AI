import React, { useState } from "react";

const Areachart = ({ teachers = [] }) => {

  // ✅ Hook ALWAYS runs
  const [mode, setMode] = useState("present");

  if (teachers.length === 0) return null;

  const chartTeachers = teachers.map(t => ({
    ...t,
    attendance: mode === "present" ? t.present : t.absent
  }));

  const maxAttendance = Math.max(...chartTeachers.map(t => t.attendance), 1);

  const points = chartTeachers.map((t, i) => {
    const x = (i / (chartTeachers.length - 1 || 1)) * 100;
    const y = 100 - (t.attendance / maxAttendance) * 100;
    return `${x},${y}`;
  });

  const areaPath = `
    M 0,100
    L ${points.join(" L ")}
    L 100,100
    Z
  `;

  return (
    <div style={{ width: "100%", height: 300 }}>

      {/* Toggle */}
      <div style={{ marginBottom: 10 }}>
        <button
          onClick={() => setMode("present")}
          style={{
            marginRight: 8,
            background: mode === "present" ? "#00ff99" : "#222",
            color: "#fff"
          }}
        >
          Present
        </button>

        <button
          onClick={() => setMode("absent")}
          style={{
            background: mode === "absent" ? "#ff5252" : "#222",
            color: "#fff"
          }}
        >
          Absent
        </button>
      </div>

      <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">
        <defs>
          <linearGradient id="areaGlow" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={mode === "present" ? "#00ff99" : "#ff5252"}
              stopOpacity="0.8"
            />
            <stop
              offset="100%"
              stopColor={mode === "present" ? "#00ff99" : "#ff5252"}
              stopOpacity="0.1"
            />
          </linearGradient>
        </defs>

        <path d={areaPath} fill="url(#areaGlow)" />

        <polyline
          fill="none"
          stroke={mode === "present" ? "#00ff99" : "#ff5252"}
          strokeWidth="1"
          points={points.join(" ")}
        />
      </svg>
    </div>
  );
};

export default Areachart;
