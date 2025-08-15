import { useState } from "react";
import { Home, Search, User, Info, Settings, Menu } from "lucide-react";
import { Link } from "react-router";

export default function Sidebar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
   <div
  className={`
    fixed top-0 left-0 h-screen w-48 bg-zinc-900 text-white flex flex-col justify-between
    transform transition-transform duration-300 ease-in-out z-40
    ${menuOpen ? "translate-x-0" : "-translate-x-full"}
    sm:translate-x-0 sm:flex
  `}
>


  <div className="flex flex-col gap-6 px-4">
        <h1 className="text-xl font-bold text-green-400 p-2 pt-6">Spotylens</h1>
    <Link to={'/Home'}>
      <button
        title="Home"
        className="flex items-center gap-3 hover:text-green-400 focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-zinc-900 rounded-md px-2 py-2"
      >
        <Home size={24} />
        <span className="text-sm font-medium">Home</span>
      </button>
    </Link>
    <Link to={'/UserPage'}>
      <button
        title="User"
        className="flex items-center gap-3 hover:text-green-400 focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-zinc-900 rounded-md px-2 py-2"
      >
        <User size={24} />
        <span className="text-sm font-medium">User</span>
      </button>
    </Link>
    <div className="flex flex-col gap-2 w-full relative">
      <button
        title="Search"
        onClick={() => setSearchOpen(!searchOpen)}
        className="flex items-center gap-3 hover:text-green-400 focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-zinc-900 rounded-md px-2 py-2 z-10 w-full text-left"
      >
        <Search size={24} />
        <span className="text-sm font-medium">Search</span>
      </button>

      <input
        type="text"
        placeholder="Search..."
        className={`
          bg-zinc-800 border border-green-400 text-white rounded-md px-3 py-2
          transition-all duration-300 ease-in-out
          w-full
          ${searchOpen ? "max-h-12 opacity-100" : "max-h-0 opacity-0 pointer-events-none"}
        `}
        onClick={(e) => e.stopPropagation()}
        style={{
          overflow: "hidden",
          transitionProperty: "max-height, opacity",
        }}
      />
    </div>
  </div>

  <div className="flex flex-col gap-6 px-4 pb-6">
    <Link to={'/About'}>
      <button
        title="About Me"
        className="flex items-center gap-3 hover:text-green-400 focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-zinc-900 rounded-md px-2 py-2"
      >
        <Info size={24} />
        <span className="text-sm font-medium">About Me</span>
      </button>
    </Link>
    <button
      title="Settings"
      className="flex items-center gap-3 hover:text-green-400 focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-zinc-900 rounded-md px-2 py-2"
    >
      <Settings size={24} />
      <span className="text-sm font-medium">Settings</span>
    </button>
  </div>
</div>

  );
}
