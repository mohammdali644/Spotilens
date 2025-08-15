import React from 'react'

export default function SeasonsStats({ data }) {
  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-2">Top Listening Seasons</h2>
      <ul className="space-y-1">
        {data.map((item, index) => (
          <li key={index} className="bg-gray-100 rounded p-2">
            <span className="font-bold">{item.season}</span>: {item.minutes}{" "}
            minutes
          </li>
        ))}
      </ul>
    </div>
  );
}
