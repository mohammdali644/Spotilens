// SeasonHighlight.jsx
import React from "react";
import { Leaf, Snowflake, Sun, CloudRain } from "lucide-react";

const SEASON_ICONS = {
  Winter: <Snowflake className="text-cyan-400 w-6 h-6" />,
  Spring: <Leaf className="text-green-400 w-6 h-6" />,
  Summer: <Sun className="text-yellow-400 w-6 h-6" />,
  Autumn: <CloudRain className="text-orange-500 w-6 h-6" />,
};

const SEASON_COLORS = {
  Winter: "text-cyan-400",
  Spring: "text-green-400",
  Summer: "text-yellow-400",
  Autumn: "text-orange-500",
};

export default function SeasonHighlight({ seasonCount }) {
  const mostListenedSeason = Object.entries(seasonCount).sort((a, b) => b[1] - a[1])[0];

  if (!mostListenedSeason) return null;

  const [season, minutes] = mostListenedSeason;

  return (
    <div className="bg-card rounded-2xl p-4 flex flex-col  gap-3.5 justify-start">
      <div className="flex gap-2  items-start 	text-left align-baseline">
      <div className="mb-2 ">{SEASON_ICONS[season]}</div>
      <h2 className={`text-lg font-semibold text-white ${SEASON_COLORS[season]}`}>
        Peak Season: {season}
      </h2>
      </div>
      <p className="text-white text-sm mt-1">
        You listened <span className="font-medium">{minutes} minutes</span> most during {season}.
      </p>
    </div>
  );
}
