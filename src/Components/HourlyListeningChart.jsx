import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid, // أعدت CartesianGrid لزيادة الوضوح
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import React from "react";

export default function HourlyListeningChart({ data }) {
  return (
    <div className="w-39/40 h-11/12">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <XAxis
            dataKey="hour"
            label={{ value: "Hour", position: "insideBottomLeft", offset: -5 }}
          />

          <Tooltip />

          {/* تعريف التدرج اللوني للـ AreaChart */}
          <defs>
            <linearGradient id="colorMinutesArea" x1="0" y1="0" x2="0" y2="1">
              {/* اللون العلوي */}
              <stop offset="3%" stopColor="#35cb6a" stopOpacity={0.8} />
              {/* اللون السفلي مع شفافية عالية */}
              <stop offset="97%" stopColor="#35cb6a" stopOpacity={0.1} />
            </linearGradient>
          </defs>

          <Area
            type="monotone" // لجعل الخط ناعم ومنحني
            dataKey="minutes"
            stroke="#35cb6a" // لون الخط العلوي للمنطقة
            fill="url(#colorMinutesArea)" // استخدام التدرج اللوني
            // لا يوجد radius هنا لأنها منطقة متصلة
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
