import React from "react";
import { Link } from "react-router-dom";

function TopArtistsList({ data }) {
  return (
    <ul>
      {data.map(({ artist, count }, idx) => (
        <li key={idx}>
          <Link
            to={`/artist/${encodeURIComponent(artist)}`}
            style={{ color: "blue", textDecoration: "underline" }}
          >
            {artist}
          </Link>{" "}
          ({count} plays)
        </li>
      ))}
    </ul>
  );
}

export default TopArtistsList;
