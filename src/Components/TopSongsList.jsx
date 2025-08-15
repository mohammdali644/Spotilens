import React from 'react'

export default function TopSongsList(props) {
  return (
    <div>
            <ul>
              {props.topSongs.map(({ title, ms_played }) => (
                <li key={title}>
                  {title} — {(ms_played / 60000).toFixed(2)} minutes played
                </li>
              ))}
            </ul>
    </div>
  )
}
