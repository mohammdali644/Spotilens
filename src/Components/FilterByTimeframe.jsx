import React, { useContext } from "react";
import Context from "./Context";

export default function FilterByTimeframe() {
  const { timeframe, setTimeframe } = useContext(Context);
  return (
    <div>
      {["4weeks", "6months", "1year", "all"].map((frame) => (
        <button
        className="text-xs rounded-3xl"
          key={frame}
          onClick={() => setTimeframe(frame)}
          style={{
            margin: "5px",
            backgroundColor: timeframe === frame ? "#35cb6a" : "#1e1e1e",
            color: "white",
            padding: "8px 12px",
            border: "none",
            cursor: "pointer",
          }}
        >
          {frame == "4weeks"
            ? "Last month"
            : frame == "6months"
            ? "Last 6 month "
            : frame == "1year"
            ? "Last Year"
            : "all"}
        </button>
      ))}
    </div>
  );
}
