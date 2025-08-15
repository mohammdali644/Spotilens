import React from "react";
import SongCard from "./SongCard";
import Title from "./Title";
import Player from "./Player";
import Sidebar from "../../Components/SideBar";

const adele = [
  {
    name: "Hello",
    artist: "Adele",
    cover:
      "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExemw3emwyeDd3ajRuaWNmZjFiZTd4eWI3cG0xMHA1MmoxZHN1Zjd5bSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/YsPxXUbjDehdS/giphy.gif",
  },
  {
    name: "Oh my God",
    artist: "Adele",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExenVudnJmd3YwcDBrb3k3anJncXY0aDVxNmg1ZG9vNzMyNzQ2b2I4NSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/NV9r5W3sg6Dy16tL6P/giphy.gif",
  },
  {
    name: "I drink wine",
    artist: "Adele",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHFnMzF2cGxodWpyN3k5YjkzMHlocWl5cHlmdHl3MWV3ZW5hdWE3byZlcD12MV9naWZzX3NlYXJjaCZjdD1n/jL108MxNRXArpciWwC/giphy.gif",
  },
  {
    name: "Skyfall",
    artist: "Adele",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOG00ZWtiamg1bGM2bnBoemZmdmIxbWhnanJ4NnFobGIxbjBqNDNwZCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/nu4DN4nKos3m0/giphy.gif",
  },
  {
    name: "Rolling in the deep",
    artist: "Adele",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExejA3OThmY3pqeDV4bDU4djBubnZ0OTM4bmd2M2plazJjMWIyMHQ2ZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/mPTHehelXxa6GjFoA7/giphy.gif",
  },
];
const pop = [
  {
    name: "Blinding Lights",
    artist: "The Weeknd",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWI0bmV3aHhsb2VjNm11d29nZ3k5dGpvZHphem8ybWtjM3l4aGN1NSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/knzOXtAcZXfGtV6FwX/giphy.gif",
  },
  {
    name: "Levitating",
    artist: "Dua Lipa",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYXo3a3Rtc29jaXhieG12d2J1d3l2dm84OHM4cDR4Y2Z1b25vbmZyMSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/MbbmfSkelgcaF1aWKr/giphy.gif",
  },
  {
    name: "As It Was",
    artist: "Harry Styles",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdXJkNHA0NW90eDZ3ejl1bXhuMmpoNXI2NjU3MTI2d3dmaGppMmJzMiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/KGiH3VLyqrrRlbbVHa/giphy.gif",
  },
  {
    name: "Watermelon Sugar",
    artist: "Harry Styles",
    cover: "https://media.giphy.com/media/10hO3rDNqqg2Xe/giphy.gif",
  },
  {
    name: "Don't Start Now",
    artist: "Dua Lipa",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNXVieGhhNXZseG5hbHI2cHMxMzR2MGFpYndubHo3OTg2azFncjg2dyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/W62jtoXchpOLjFBGow/giphy.gif",
  },
  {
    name: "Save Your Tears",
    artist: "The Weeknd",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmRhd21xbHc4YW5rd2NxdGpvZ2xjZWZpMjA3NzI5YW03MTJpOWpjaiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/QJMfABQ3lIXlCgTx9K/giphy.gif",
  },
  {
    name: "Bad Habits",
    artist: "Ed Sheeran",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExem9hMGwxbWp6YTVraHUxM3FneW56ZDJ2bmc5dWdxcjhvNHA5ODUyeSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/hSdd5MEeRfOi7Coov4/giphy.gif",
  },
  {
    name: "Shivers",
    artist: "Ed Sheeran",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNG9pd215b2FuOHJwMzFjMXhvNjA2eHdtMjBwaGh3d3gzaXhldmFzZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/wD80nTE9TH5hLgqiev/giphy.gif",
  },
  {
    name: "Peaches",
    artist: "Justin Bieber",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaG9mZXI4Nm56NWpyY3BydHl2N2o3a2pvZGFrNjR2ZHpienJjcXV4eiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/DBmlL0SFd9ackLsgXt/giphy.gif",
  },
];
const recommended = [
  {
    name: "Flowers",
    artist: "Miley Cyrus",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOG44ZDZqcnh5azYwNGNwd29hZGN4MmYwZmthNHdvMm12OWRkNGZ0ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/PiKQRIaA9qdHLIIBS2/giphy.gif",
  },
  {
    name: "Water",
    artist: "Tyla",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbWs0endoZXF5M3lkY2lmMmFpMTZnYmhxdmEwZmlpODF6Y2N1M2k5MCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/iFVWi4DYE2UUC3V6Ma/giphy.gif",
  },
  {
    name: "Anti-Hero",
    artist: "Taylor Swift",
    cover:
      "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExc2VmbTdzNTIwenY3ZXBycmw1enBtdXFrY2dna2U1bnBiMjQ4eWVncyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/zXEX9aqW5EvWmDFkOO/giphy.gif",
  },
];

const Home = () => {
  return (
    <>
      <div className="lg:ml-50 md:ml-45 sm:ml-25">
        <div className="px-6 py-4">
          <Title text="Adele" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-4">
            {adele.map((song, index) => (
              <SongCard key={index} song={song} />
            ))}
          </div>
        </div>
        <div className="px-6 py-4">
          <Title text="Pop" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-4">
            {pop.map((song, index) => (
              <SongCard key={index} song={song} />
            ))}
          </div>
        </div>
        <div className="px-6 py-4">
          <Title text="Recommended for you" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-4">
            {recommended.map((song, index) => (
              <SongCard key={index} song={song} />
            ))}
          </div>
        </div>

        <div className="flex">
          <Sidebar />
        </div>
        <div className="h-screen relative pb-20">
          <Player />
        </div>
      </div>
    </>
  );
};

export default Home;
