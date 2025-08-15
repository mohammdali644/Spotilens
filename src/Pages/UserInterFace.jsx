import React, { useContext, useState } from "react";
import "./userinterface.css";
import { MdSettings } from "react-icons/md";
import { FaRegCirclePlay } from "react-icons/fa6";
import { GiLoveSong } from "react-icons/gi";
import { MdOutlineTimer } from "react-icons/md";
import { FaChartLine } from "react-icons/fa";
import { IoPartlySunny } from "react-icons/io5";
import HourlyListeningChart from "../Components/HourlyListeningChart";
import Context from "../Components/Context";
import FilterByTimeframe from "../Components/FilterByTimeframe";
import { Link } from "react-router";
import { MdClose } from "react-icons/md";
import ".././App.css";

export default function UserInterFace() {
  const [showModal, setshowModal] = useState(false);
  const [showArtisit, setArtisit] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [songserch, setsongserch] = useState("");

  const {
    totalPlays,
    uniqueSongs,
    totalMinutes,
    avgDaily,
    seasonData,
    timeOfDayStats,
    topArtists,
    topSongs,
  } = useContext(Context);

  let theS = seasonData
    .filter((item) => item.minutes > "32000")
    .map((item) => {
      return `${item.season} / ${item.minutes}  `;
    });

  const filteredData = topArtists.filter((item) =>
    item.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSongData = topSongs.filter((item) =>
    item.title.toLowerCase().includes(songserch.toLowerCase())
  );

  return (
    <div className="section max-h-fit sm:max-h-screen bg-[#121212]">
      <div className="main-section w-full max-w-screen-2xl mx-auto px-4 flex justify-center items-start bg-[#121212] py-4">
        <div className="w-full flex flex-col gap-6">
          {/* Profile Section */}
          <div className="w-full flex justify-center">
            <div className="w-full bg-black rounded-lg flex flex-wrap sm:flex-nowrap justify-between items-center p-4 gap-4">
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    src="/profile.jpg"
                    className="w-full h-full object-cover"
                    alt="Profile"
                  />
                </div>
                <div className="flex flex-col justify-center overflow-hidden">
                  <h1 className="text-xl sm:text-3xl font-bold text-white truncate">
                    Alex Johnso
                  </h1>
                  <small className="text-xs text-gray-500 whitespace-nowrap">
                    Music Enthusiast
                  </small>
                </div>
              </div>
              <div className="flex-shrink-0">
                <button className="flex items-center justify-center gap-2 bg-[#121212] px-4 py-2.5 rounded-3xl">
                  <MdSettings size={20} color="grey" />
                  <p className="text-gray-500 font-bold text-sm sm:text-base">
                    Edit Profile
                  </p>
                </button>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="w-full flex flex-col gap-4">
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: <FaRegCirclePlay size={24} color="gray" />,
                  label: "Total Plays",
                  value: totalPlays,
                },
                {
                  icon: <GiLoveSong size={24} color="gray" />,
                  label: "Different Song",
                  value: uniqueSongs,
                },
                {
                  icon: <MdOutlineTimer size={24} color="gray" />,
                  label: "Total Listening Time",
                  value: `${totalMinutes} min`,
                },
              ].map(({ icon, label, value }, idx) => (
                <div
                  key={idx}
                  className="bg-[#1e1e1e] rounded-lg p-4 flex justify-between items-center font-bold"
                >
                  <div className="flex items-center gap-2">
                    {icon}
                    <small className="text-xl text-gray-500">{label}</small>
                  </div>
                  <h1 className="text-white text-xl">{value}</h1>
                </div>
              ))}
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: <FaChartLine size={24} color="gray" />,
                  label: "AVG.Daily Listening",
                  value: `${avgDaily} min/day`,
                },
                {
                  icon: <IoPartlySunny size={24} color="gray" />,
                  label: "Most Active Listening",
                  value: theS,
                },
              ].map(({ icon, label, value }, idx) => (
                <div
                  key={idx}
                  className="bg-[#1e1e1e] rounded-lg p-4 flex justify-between items-center font-bold"
                >
                  <div className="flex items-center gap-2">
                    {icon}
                    <small className="text-xl text-gray-500">{label}</small>
                  </div>
                  <h1 className="text-white text-xl">{value}</h1>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="w-full h-96 flex justify-center items-center">
              {" "}
              <div className="w-full h-11/12 bg-[#1e1e1e] rounded-lg flex justify-center items-center">
                <HourlyListeningChart data={timeOfDayStats} />{" "}
              </div>{" "}
            </div>
          </div>

          {/* Filter */}
          <div className="w-full flex justify-end">
            <div className="pr-2.5">
              <FilterByTimeframe />
            </div>
          </div>

          {/* Top Artists and Songs */}
          <div className=" grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Artists */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center">
                <span className="text-xl font-bold text-white">
                  Top 100 Artists
                </span>
                <sub className="text-xs font-bold text-gray-500">
                  {" "}
                  &nbsp;(By Plays)
                </sub>
              </div>
              <div className="bg-[#1e1e1e] rounded-lg overflow-hidden h-110 relative">
                {topArtists.map((item, index) => (
                  <Link
                    to={`/artist/${encodeURIComponent(item.artist)}`}
                    key={index}
                  >
                    <section className="w-full border-b border-gray-500 py-4 px-6 flex flex-col sm:flex-row sm:justify-between sm:items-center font-bold">
                      <article className="flex items-center gap-4">
                        <h1 className="text-white text-lg w-8">{index + 1}</h1>
                        <div className="w-12 h-12 overflow-hidden rounded-full">
                          <img
                            src="/profile.jpg"
                            className="w-full h-full object-cover"
                            alt="Artist"
                          />
                        </div>
                        <div className="flex flex-col">
                          <h2 className="text-white text-base sm:text-lg">
                            {item.artist}
                          </h2>
                          <span className="text-sm text-gray-400">Music</span>
                        </div>
                      </article>
                      <p className="text-gray-400 text-sm sm:text-base mt-2 sm:mt-0">
                        {item.count} plays
                      </p>
                    </section>
                  </Link>
                ))}
                <div className="absolute bottom-0 w-full h-2/12 backdrop-blur-xs flex justify-center items-center">
                  <button
                    onClick={() => {
                      setArtisit(!showArtisit);
                    }}
                    className="bg-gray-500 text-white p-3 rounded-3xl font-bold cursor-pointer"
                  >
                    Show More
                  </button>
                </div>
              </div>
              {showArtisit && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex flex-col justify-evenly items-center z-50">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-5/12 px-4 py-2 rounded-lg bg-[#1e1e1e] text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] transition duration-200"
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                    }}
                  />
                  <button
                    className="text-gray-400 absolute top-20 right-20 text-4xl cursor-pointer"
                    onClick={() => setArtisit(false)}
                  >
                    &times;
                  </button>
                  <div className="bg-zinc-900 p-5 max-h-[80vh] overflow-y-auto w-[90%] max-w-xl text-white rounded-xl shadow-xl">
                    <h3 className="mb-3 text-lg font-semibold">
                      All Top Tracks
                    </h3>
                    <ul className="list-none p-0">
                      {filteredData?.length > 0 ? (
                        filteredData.map((item, i) => (
                          <Link
                            to={`/artist/${encodeURIComponent(item.artist)}`}
                            key={i}
                          >
                            <li
                              key={i}
                              className="flex justify-between py-2 border-b border-zinc-700"
                            >
                              <span>{item.artist}</span>
                              <span>{item.count} plays</span>
                            </li>
                          </Link>
                        ))
                      ) : (
                        <h1 className="text-3xl text-white font-bold">
                          No Results Found
                        </h1>
                      )}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Top Songs */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center">
                <span className="text-xl font-bold text-white">
                  Top 100 Songs
                </span>
                <sub className="text-xs font-bold text-gray-500">
                  {" "}
                  &nbsp;(By Listening Time)
                </sub>
              </div>
              <div className="bg-[#1e1e1e] rounded-lg overflow-hidden h-110 relative">
                {topSongs.map((item, index) => (
                  <section
                    key={index}
                    className="w-full border-b border-gray-500 py-4 px-6 flex flex-col sm:flex-row sm:justify-between sm:items-center font-bold"
                  >
                    <div className="flex items-center gap-4">
                      <h1 className="text-white text-lg">{index + 1}</h1>
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-600"></div>
                      <div className="flex flex-col">
                        <h2 className="text-sm sm:text-base font-bold text-white">
                          {item.title}
                        </h2>
                        <span className="text-xs text-gray-500">Music</span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-gray-500 mt-2 sm:mt-0">
                      {(item.ms_played / 60000).toFixed(1)} min
                    </p>
                  </section>
                ))}
                <div className="absolute bottom-0 w-full h-2/12 backdrop-blur-xs flex justify-center items-center">
                  <button
                    onClick={() => {
                      setshowModal(!showModal);
                    }}
                    className="bg-gray-500 text-white p-3 rounded-3xl font-bold cursor-pointer"
                  >
                    Show More
                  </button>
                </div>
              </div>
            </div>
            {showModal && (
              <div
                className="fixed inset-0 bg-black bg-opacity-60 flex flex-col justify-evenly items-center z-50"
                // onClick={() => setshowModal(false)}
              >
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-5/12 px-4 py-2 rounded-lg bg-[#1e1e1e] text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] transition duration-200"
                  onChange={(e) => {
                    setsongserch(e.target.value);
                  }}
                />
                <button
                  className="text-gray-400 absolute top-20 right-20 text-4xl cursor-pointer"
                  onClick={() => setshowModal(false)}
                >
                  &times;
                </button>
                <div className="bg-zinc-900 p-5 max-h-[80vh] overflow-y-auto w-[90%] max-w-xl text-white rounded-xl shadow-xl relative">
                  <h3 className="mb-3 text-lg font-semibold">All Top Tracks</h3>

                  <ul className="list-none p-0">
                    {filteredSongData.length > 0 ? (
                      filteredSongData.map((item, i) => (
                        <li
                          key={i}
                          className="flex justify-between py-2 border-b border-zinc-700"
                        >
                          <span>{item.title}</span>
                          <span>
                            {(item.ms_played / 60000).toFixed(1)} plays
                          </span>
                        </li>
                      ))
                    ) : (
                      <h1 className="text-3xl text-white font-bold">
                        No Results Found
                      </h1>
                    )}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="w-full pt-6 border-t-2 border-gray-500 text-center">
            <span className="text-gray-500 text-sm">
              &copy; 2025 Your Music App. All Rights Reserved.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}