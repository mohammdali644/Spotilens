import { Play, Pause, SkipBack, SkipForward, Shuffle, Volume2, ListMusic, Mic2, Maximize2, Plus } from 'lucide-react';
import { useState } from 'react';

const PlayerBar = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(50); // dummy value
  const currentTime = '1:41';
  const duration = '3:07';

  return (
    <div className="w-full bg-black text-white flex items-center justify-between px-4 py-2 fixed bottom-0 z-50">
      {/* Left - Song Info */}
      <div className="flex items-center gap-3 w-1/4">
        <img
          src="https://i.scdn.co/image/ab67616d00001e0214708582343096b8f17d5515"
          alt="cover"
          className="w-14 h-14 object-cover rounded"
        />
        <div>
          <p className="text-sm font-semibold">Ordinary</p>
          <p className="text-xs text-gray-400">Alex Warren</p>
        </div>
        <button>
          <Plus size={16} className="text-white ml-2" />
        </button>
      </div>

      {/* Middle - Controls */}
      <div className="flex flex-col items-center w-2/4">
        <div className="flex items-center gap-6 mb-1">
          <Shuffle size={18} />
          <SkipBack size={18} />
          <button
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-black"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <SkipForward size={18} />
          <Mic2 size={18} />
        </div>
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-gray-400">{currentTime}</span>
          <div className="flex-1 h-1 bg-gray-700 rounded overflow-hidden">
            <div className="h-full bg-white" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="text-xs text-gray-400">{duration}</span>
        </div>
      </div>

      {/* Right - Extra Controls */}
      <div className="flex items-center gap-4 w-1/4 justify-end">
        <ListMusic size={18} />
        <Mic2 size={18} />
        <div className="flex items-center gap-2">
          <Volume2 size={18} />
          <div className="w-20 h-1 bg-gray-700 rounded overflow-hidden">
            <div className="h-full bg-white w-3/4"></div>
          </div>
        </div>
        <Maximize2 size={18} />
      </div>
    </div>
  );
};

export default PlayerBar;
