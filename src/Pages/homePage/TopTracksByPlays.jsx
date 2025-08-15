import React, { useEffect, useState } from 'react';

const TopTracksByPlays = () => {
  const [range, setRange] = useState('always');
  const [topTracks, setTopTracks] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch('/spotify_data_history.json')
      .then((response) => response.json())
      .then((jsonData) => {
        const filtered = filterDateRange(jsonData, range);
        const top = getTopTracks(filtered);
        setTopTracks(top);
      })
      .catch((error) => {
        console.error('Error loading data:', error);
      });
  }, [range]);

  const filterDateRange = (data, range) => {
    const currentDay = new Date("2023-06-11T23:05:06Z");
    let cutoff;

    switch (range) {
      case 'fourWeeks':
        cutoff = new Date(currentDay);
        cutoff.setDate(cutoff.getDate() - 28);
        break;
      case 'sixMonths':
        cutoff = new Date(currentDay);
        cutoff.setDate(cutoff.getDate() - 180);
        break;
      case 'aYear':
        cutoff = new Date(currentDay);
        cutoff.setDate(cutoff.getDate() - 360);
        break;
      case 'always':
      default:
        return data;
    }

    return data.filter(item => new Date(item.ts) >= cutoff);
  };

  const getTopTracks = (data) => {
    const count = {};
    data.forEach((play) => {
      const track = play.master_metadata_track_name;
      if (track) {
        count[track] = (count[track] || 0) + 1;
      }
    });

    return Object.entries(count)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 100);
  };

  return (
    <div className="bg-zinc-900 text-white p-6 rounded-2xl max-w-2xl mx-auto shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">
          Top Tracks <span className="text-sm text-gray-400">(by plays)</span>
        </h2>
        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className="bg-zinc-800 text-white px-3 py-1 rounded-md border border-gray-700"
        >
          <option value="fourWeeks">Last 4 Weeks</option>
          <option value="sixMonths">Last 6 Months</option>
          <option value="aYear">Last 1 Year</option>
          <option value="always">Since Always</option>
        </select>
      </div>

      <ul className="list-none p-0">
        {topTracks.slice(0, 4).map(([track, count], i) => (
          <li key={i} className="flex justify-between py-2 border-b border-zinc-700">
            <div>
              <div className="font-medium">{track}</div>
              <div className="text-sm text-gray-500">Genre unknown</div>
            </div>
            <div className="text-gray-300 text-sm">{count} plays</div>
          </li>
        ))}
      </ul>

      <div className="text-center mt-5">
        <button
          onClick={() => setShowModal(true)}
          className="bg-zinc-800 text-white px-4 py-2 rounded-md border border-gray-700 hover:bg-zinc-700"
        >
          Show More
        </button>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50"
          onClick={() => setShowModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-zinc-900 p-5 max-h-[80vh] overflow-y-auto w-[90%] max-w-xl text-white rounded-xl shadow-xl"
          >
            <h3 className="mb-3 text-lg font-semibold">All Top Tracks</h3>
            <ul className="list-none p-0">
              {topTracks.map(([track, count], i) => (
                <li key={i} className="flex justify-between py-2 border-b border-zinc-700">
                  <span>{track}</span>
                  <span>{count} plays</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopTracksByPlays;
