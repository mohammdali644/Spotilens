import React, { useState } from "react";
import {
  filterPlaysByTimeframe,
  getAverageDailyListeningMinutes,
  getHourlyListeningStats,
  getListeningBySeasonSorted,
  getTopArtistsByPlayCount,
  getTopSongsByPlayTime,
  getTotalListeningMinutes,
  getTotalPlays,
  getUniqueSongsCount,
} from "../Components/UserFunc";
import HourlyListeningChart from "../Components/HourlyListeningChart";
import SeasonsStats from "../Components/SeasonsStats";
import TopArtistsList from "../Components/TopArtistsList";
import TopSongsList from "../Components/TopSongsList";
import Context from "../Components/Context";
import FilterByTimeframe from "../Components/FilterByTimeframe";
import UserInterFace from "./UserInterFace";
import TopTracksByPlays from "../Components/TopTracksByPlays";

function UserPage(props) {
  const [timeframe, setTimeframe] = useState("all");

  if (!Array.isArray(props.data) || props.data.length === 0) {
    return <p>Loading or no data yet...</p>;
  }

  const totalPlays = getTotalPlays(props.data);
  const uniqueSongs = getUniqueSongsCount(props.data);
  const totalMinutes = getTotalListeningMinutes(props.data);
  const avgDaily = getAverageDailyListeningMinutes(props.data);
  const timeOfDayStats = getHourlyListeningStats(props.data);
  const seasonData = getListeningBySeasonSorted(props.data);
  const filteredPlays = filterPlaysByTimeframe(props.data, timeframe);
  const topArtists = getTopArtistsByPlayCount(filteredPlays);
  const topSongs = getTopSongsByPlayTime(filteredPlays);

  const contextData = {
    timeframe,
    setTimeframe,
    totalPlays,
    uniqueSongs,
    totalMinutes,
    avgDaily,
    seasonData,
    timeOfDayStats,
    topArtists,
    topSongs,
  };

  return (
    <>
      <Context.Provider value={contextData}>

        <UserInterFace />

      </Context.Provider>
    </>
  );
}

export default UserPage;
