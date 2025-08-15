import React, { useState } from "react";
import SeasonPieChart from "./SeasonPieChart";
import SongsSlider from "./SongsSlider";
function getTotalPlays(plays) {
  return plays.length;
}

function getUniqueSongsCount(plays) {
  const uniqueSongs = new Set(plays.map((p) => p.master_metadata_track_name));
  return uniqueSongs.size;
}

function getTotalMinutes(plays) {
  const totalMs = plays.reduce((acc, p) => acc + (p.ms_played || 0), 0);
  return (totalMs / 60000).toFixed(2);
}

function getPlayPercentage(artistPlaysCount, totalPlaysCount) {
  if (totalPlaysCount === 0) return "0%";
  return ((artistPlaysCount / totalPlaysCount) * 100).toFixed(1) + "%";
}

function getTop20Songs(plays) {
  const songMap = new Map();

  plays.forEach((play) => {
    const songKey = `${play.master_metadata_track_name}||${
      play.master_metadata_album_album_name || "Unknown Album"
    }`;
    const playedMs = play.ms_played || 0;

    if (songMap.has(songKey)) {
      songMap.set(songKey, songMap.get(songKey) + playedMs);
    } else {
      songMap.set(songKey, playedMs);
    }
  });

  const sortedSongs = Array.from(songMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20);

  return sortedSongs;
}

function getArtistRank(artistName, allArtistsRanked) {
  if (!allArtistsRanked || allArtistsRanked.length === 0) return "N/A";
  const index = allArtistsRanked.findIndex((a) => a.artist === artistName);
  return index === -1 ? "Not in Top 100" : index + 1;
}

function getFavoriteSeason(plays) {
  const seasonCount = { Winter: 0, Spring: 0, Summer: 0, Autumn: 0 };

  plays.forEach((play) => {
    const date = new Date(play.ts);
    const month = date.getMonth();

    if ([11, 0, 1].includes(month)) seasonCount.Winter++; // Dec, Jan, Feb
    else if ([2, 3, 4].includes(month)) seasonCount.Spring++; // Mar, Apr, May
    else if ([5, 6, 7].includes(month)) seasonCount.Summer++; // Jun, Jul, Aug
    else if ([8, 9, 10].includes(month)) seasonCount.Autumn++; // Sep, Oct, Nov
  });

  return seasonCount;
}

function SongsModal({ isOpen, onClose, songs, artistName }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
      <div className="bg-card p-6 rounded-lg shadow-lg max-h-[90vh] overflow-y-auto w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">All Top Songs by {artistName}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            &times;
          </button>
        </div>
        <ul className="space-y-3">
          {songs.map(([songKey, ms], index) => {
            const [songName] = songKey.split("||");
            return (
              <li
                key={index}
                className="flex justify-between items-center py-2 border-b border-gray-700 last:border-b-0"
              >
                <div className="flex items-center">
                  <span className="text-sm text-muted w-6 mr-2">
                    {index + 1}
                  </span>
                  <span className="font-medium">{songName}</span>
                </div>
                <span className="text-sm text-muted">
                  {(ms / 60000).toFixed(0)} min
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function ArtistProfile({
  plays,
  artistName,
  allPlays,
  allArtistsRanked,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const totalPlays = getTotalPlays(plays);
  const uniqueSongsCount = getUniqueSongsCount(plays);
  const totalMinutes = getTotalMinutes(plays);
  const playPercentage = getPlayPercentage(totalPlays, allPlays.length);
  const top20Songs = getTop20Songs(plays);
  const artistRank = getArtistRank(artistName, allArtistsRanked);
  const seasonPlayCounts = getFavoriteSeason(plays);

  return (
    <div
      className="flex flex-col min-h-screen p-6 md:p-10"
      style={{
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#121212",
        color: "#FFFFFF",
      }}
    >
      <style>
        {`
          body {
            margin: 0;
            padding: 0;
            min-height: 100vh;
            background-color: #121212;
          }
          #root {
            min-height: 100vh;
          }
          .bg-card {
            background-color: #1E1E1E;
          }
          .highlight-red {
            color: #E53E3E;
          }
          .highlight-purple {
            color: #9F7AEA;
          }
          .text-muted {
            color: #A0AEC0;
          }
          .profile-pic-bg {
            background: radial-gradient(circle at center, rgba(229, 62, 62, 0.3) 0%, rgba(229, 62, 62, 0) 70%);
          }

          /* Scrollbar Styling */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #1E1E1E;
}

::-webkit-scrollbar-thumb {
  background-color: #555;
  border-radius: 10px;
  border: 2px solid #1E1E1E;
}

/* For Firefox */
* {
  scrollbar-width: thin;
  scrollbar-color: #555 #1E1E1E;
}

        `}
      </style>

      <div className="max-w-7xl mx-auto flex-grow">
        <header className=" flex items-center mb-10">
          <div className="relative w-16 h-16 mr-4">
            <div className="absolute inset-0 profile-pic-bg rounded-full"></div>
            <div className="relative w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center">
              {/* هنا يمكنك إضافة صورة الفنان إذا كانت متوفرة */}
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold">{artistName}</h1>
            <p className="text-lg text-muted">Artist</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-6">
            <div className="bg-card p-6 rounded-lg shadow-md">
              <p className="text-sm text-muted">Total Plays</p>
              <p className="text-4xl font-bold">
                {totalPlays.toLocaleString()}
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md">
              <p className="text-sm text-muted">Different Songs</p>
              <p className="text-4xl font-bold">{uniqueSongsCount}</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md">
              <p className="text-sm text-muted">Total Minutes Listened</p>
              <p className="text-4xl font-bold">
                {Number(totalMinutes).toFixed()}{" "}
                <span className="text-2xl">min</span>
              </p>
            </div>
          </div>

          <div className="md:col-span-1 bg-card p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">
              Your Top 20 Songs by
              <br />
              {artistName}
            </h2>
            <ul className="space-y-3" id="songList">
              {top20Songs.slice(0, 5).map(([songKey, ms], index) => {
                const [songName] = songKey.split("||");
                return (
                  <li
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-gray-700 last:border-b-0"
                  >
                    <div className="flex items-center">
                      <span className="text-sm text-muted w-6 mr-2">
                        {index + 1}
                      </span>
                      <span className="font-medium">{songName}</span>
                    </div>
                    <span className="text-sm text-muted">
                      {(ms / 60000).toFixed(0)} min
                    </span>
                  </li>
                );
              })}
            </ul>
            {top20Songs.length > 5 && (
              <button
                className="mt-4 w-full bg-green-500 hover:bg-gray-100 hover:text-black text-white py-2 px-4 rounded-lg transition-colors duration-200"
                onClick={() => setIsModalOpen(true)}
              >
                Show All Songs
              </button>
            )}
          </div>

          <div className="md:col-span-1 space-y-6">
            <div className="bg-card p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-1">
                Share of Total Plays
              </h3>
              <p>
                {artistName} represents{" "}
                <span className="text-sm text-green-400">{playPercentage}</span>{" "}
                of your total plays.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-1">Artist Rank</h3>
              <p>
                <span className="text-sm highlight-purple">#{artistRank}</span>{" "}
                in your Top 100 Artists
              </p>
            </div>
            <div>
              <SeasonPieChart seasonCount={seasonPlayCounts} />
            </div>
          </div>
        </div>

        {/* songslider */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Songs by {artistName}</h2>
          <SongsSlider
            songs={top20Songs.map(([key]) => {
              const [song] = key.split("||");
              return {
                title: song,
                cover: "https://via.placeholder.com/150",
              };
            })}
          />
        </div>
      </div>
      <footer className="text-center text-sm text-muted mt-10">
        <p>© 2023 Your Music App. All rights reserved.</p>
      </footer>

      <SongsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        songs={top20Songs}
        artistName={artistName}
      />
    </div>
  );
}
