import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserPage from "./Pages/UserPage";
import axios from "axios";
import { useEffect, useState } from "react";
import ArtistProfilePage from "./Pages/ArtistProfilePage";
import Sidebar from "./Components/SideBar";
import Home from "./Pages/homePage/Home";
import About from "./Pages/About";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("/spotify_data_history.json")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.error("Error loading JSON:", error);
      });
  }, []);

  if (!Array.isArray(data) || data.length === 0) {
    return <p>Loading or no data yet...</p>;
  }

  return (
    <>
    
      <div className="flex">
        <Sidebar />
      </div>
        <Routes>
          <Route path="/UserPage" element={<UserPage data={data} />} />
          <Route path="/" element={<Home />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route
            path="/artist/:name"
            element={<ArtistProfilePage data={data} />}
          />
        </Routes>
    </>
  );
}

export default App;
