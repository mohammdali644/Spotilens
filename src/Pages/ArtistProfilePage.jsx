import { useParams } from "react-router-dom";
import ArtistProfile from "../Components/ArtistProfile";
import { getTopArtistsByPlayCount } from "../Components/UserFunc";

function ArtistProfilePage({ data }) {
  const { name } = useParams();

  const artistPlays = data.filter(
    (p) => p.master_metadata_album_artist_name === name
  );

  const topArtists = getTopArtistsByPlayCount(data); // All time

  return (
    <>
            <div className="flex">
        </div>
    <ArtistProfile
      plays={artistPlays}
      artistName={name}
      allPlays={data}
      allArtistsRanked={topArtists}
    />
    </>
  );
}

export default ArtistProfilePage;
