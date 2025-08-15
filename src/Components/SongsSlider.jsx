import React, { useRef } from "react";


function SongsSlider({ songs }) {
  const sliderRef = useRef(null);



  return (
    <div className="relative">

      <div
        ref={sliderRef}
        className="flex space-x-4 overflow-x-auto pb-4 hide-scrollbar "
      >
        {songs.map((song, index) => (
          <div
            key={index}
            className="bg-zinc-800 flex-shrink-0 w-42 p-4 rounded-xl text-center  hover:bg-zinc-700 hover:shadow-lg hover:scale-105 transition-transform transition-colors duration-300 "
          >
            <img
              src="/albumName.jpg"
              alt={song.title}
              className="w-full h-32 object-cover rounded mb-2 transform transition-transform duration-300 hover:scale-110"
            />
            <p className="text-sm font-medium mt-5">{song.title}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default SongsSlider;
