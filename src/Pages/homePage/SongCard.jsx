import React from 'react';

const SongCard = ({ song }) => {
  return (
    <div className="bg-neutral-800 hover:bg-neutral-700 p-4 rounded-xl transition-colors duration-300 cursor-pointer">
      <img
        src={song.cover}
        alt={song.name}
        className="w-full h-auto rounded-lg mb-3"
      />
      <h3 className="text-white font-semibold truncate">{song.name}</h3>
      <p className="text-sm text-neutral-400 truncate">{song.artist}</p>
    </div>
  );
};

export default SongCard;
