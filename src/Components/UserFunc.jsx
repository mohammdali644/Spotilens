import React from 'react'


export function getTotalPlays(plays) {
    return plays.length;
  }

export function getUniqueSongsCount(plays) {
    const songSet = new Set();
    plays.forEach((play) => {
      if (play.master_metadata_track_name) {
        songSet.add(play.master_metadata_track_name);
      }
    });
  
    return songSet.size;
  }


export function getTotalListeningMinutes(plays) {
    const totalMs = plays.reduce((sum, play) => sum + (play.ms_played || 0), 0);
    return Math.floor(totalMs / 60000);
  }
  
export function getAverageDailyListeningMinutes(plays) {
    const totalMs = plays.reduce((sum, play) => sum + (play.ms_played || 0), 0);
  
    const daySet = new Set();
  
    plays.forEach(play => {
      const date = new Date(play.ts);
      const dateString = date.toISOString().split('T')[0]; 
      daySet.add(dateString);
    });
  
    const uniqueDays = daySet.size;
    if (uniqueDays === 0) return 0;
  
    const averagePerDayMs = totalMs / uniqueDays;
    return Math.floor(averagePerDayMs / 60000); 
  }
  

// export function getListeningTimeOfDay(plays) {
//     const timeBuckets = {
//       Morning: 0,   
//       Afternoon: 0, 
//       Evening: 0,  
//       Night: 0     
//     };
  
//     plays.forEach(play => {
//       const date = new Date(play.ts);
//       const hour = date.getUTCHours(); 
  
//       const ms = play.ms_played || 0;
  
//       if (hour >= 6 && hour < 12) {
//         timeBuckets.Morning += ms;
//       } else if (hour >= 12 && hour < 18) {
//         timeBuckets.Afternoon += ms;
//       } else if (hour >= 18 && hour < 24) {
//         timeBuckets.Evening += ms;
//       } else {
//         timeBuckets.Night += ms;
//       }
//     });
  
//     return timeBuckets;
//   }
  
export function getHourlyListeningStats(plays) {
  const hours = Array(24).fill(0); 

  plays.forEach((play) => {
    const date = new Date(play.ts);
    const hour = date.getUTCHours(); 
    const ms = play.ms_played || 0;

    hours[hour] += ms;
  });

  return hours.map((ms, hour) => ({
    hour,
    minutes: Math.floor(ms / 60000), 
  }));
}

export function getListeningBySeasonSorted(plays) {
  const seasons = {
    Spring: 0, 
    Summer: 0, 
    Fall: 0, 
    Winter: 0, 
  };

  plays.forEach((play) => {
    const date = new Date(play.ts);
    const month = date.getUTCMonth() + 1;

    const ms = play.ms_played || 0;

    if (month >= 3 && month <= 5) {
      seasons.Spring += ms;
    } else if (month >= 6 && month <= 8) {
      seasons.Summer += ms;
    } else if (month >= 9 && month <= 11) {
      seasons.Fall += ms;
    } else {
      seasons.Winter += ms;
    }
  });

  const sortedSeasons = Object.entries(seasons)
    .sort((a, b) => b[1] - a[1]) 
    .map(([season, ms]) => ({
      season,
      minutes: Math.floor(ms / 60000), 
    }));

  return sortedSeasons;
}

  

  
// ------------------------------------------------------



export function filterPlaysByTimeframe(plays, timeframe) {
    const now = new Date("2023-12-18T17:33:32Z");
    let cutoffDate;
  
    switch (timeframe) {
      case '4weeks':
        cutoffDate = new Date(now.setDate(now.getDate() - 28));
        break;
      case '6months':
        cutoffDate = new Date(now.setMonth(now.getMonth() - 6));
        break;
      case '1year':
        cutoffDate = new Date(now.setFullYear(now.getFullYear() - 1));
        break;
      case 'all':
      default:
        return plays;
    }
  
    return plays.filter(play => new Date(play.ts) >= cutoffDate);
  }

  
export function getTopArtistsByPlayCount(plays, limit = 100) {
    const artistCounts = {};
  
    plays.forEach(play => {
      const artist = play.master_metadata_album_artist_name;
      if (!artist) return;
  
      if (artistCounts[artist]) {
        artistCounts[artist] += 1;
      } else {
        artistCounts[artist] = 1;
      }
    });
  
    const sorted = Object.entries(artistCounts)
      .sort((a, b) => b[1] - a[1]) 
      .slice(0, limit) 
      .map(([artist, count]) => ({ artist, count }));
  
    return sorted;
  }

  


export function getTopSongsByPlayTime(plays, limit = 100) {
    const songPlayTime = {};
  
    plays.forEach(play => {
      const song = play.master_metadata_track_name;
      const artist = play.master_metadata_album_artist_name;
      const key = `${song} - ${artist}`;
  
      if (!song || !artist) return;
  
      if (songPlayTime[key]) {
        songPlayTime[key] += play.ms_played || 0;
      } else {
        songPlayTime[key] = play.ms_played || 0;
      }
    });
  
    const sorted = Object.entries(songPlayTime)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([title, ms_played]) => ({ title, ms_played }));
  
    return sorted;
  }
  

