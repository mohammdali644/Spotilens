import { Shuffle, SkipBack, Play, SkipForward, Repeat, Volume2, Settings, } from "lucide-react";
  
  export default function MusicPlayer() {
    return (
      <div className="w-full fixed bottom-0 bg-zinc-900 text-white flex items-center justify-between px-4 py-3 border-t border-zinc-800 z-30">
        <div className="flex items-center gap-3 w-1/3 min-w-0">
          <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYXhiZmQyZ3Juc2l5c3IxeDN3ZXJlZ3Rmb3hod3E3NWJ0bW10bXY5MiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/xUA7b6z2ktiX9pWe9W/giphy.gif" alt="Wind of winter" className="w-12 h-12 rounded object-cover"/>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold truncate">Winds of Winter</span>
            <span className="text-xs text-gray-400 truncate">Ramin Djawadi</span>
          </div>
        </div>
  
        <div className="flex flex-col items-center justify-center w-1/3 max-w-lg">
          <div className="flex gap-4 items-center">
            <button className="hover:text-green-400">
              <Shuffle size={16} />
            </button>
            <button className="hover:text-green-400">
              <SkipBack size={16} />
            </button>
            <button className="bg-white text-black rounded-full p-2 hover:scale-105 transition">
              <Play size={20} />
            </button>
            <button className="hover:text-green-400">
              <SkipForward size={16} />
            </button>
            <button className="hover:text-green-400">
              <Repeat size={16} />
            </button>
          </div>
  
          <div className="flex items-center gap-2 text-xs mt-1 w-full px-2">
            <span>1:41</span>
            <div className="w-full bg-zinc-700 h-1 rounded relative overflow-hidden">
              <div className="bg-green-400 h-1 w-[55%] rounded absolute left-0 top-0"></div>
            </div>
            <span>3:07</span>
          </div>
        </div>
  
        <div className="flex items-center gap-3 justify-end w-1/3">
          <Volume2 size={16} className="hover:text-green-400" />
          <div className="w-24 h-1 bg-zinc-700 rounded relative overflow-hidden">
            <div className="bg-white h-1 w-[70%] rounded absolute left-0 top-0"></div>
          </div>
          <Settings size={16} className="hover:text-green-400" />
        </div>
      </div>
    );
  }
  