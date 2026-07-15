import "./App.css";
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCard from "./components/StatsCard";
import ChartSection from "./components/ChartSection";
import UserProfile from "./components/UserProfile";
import DataTable from "./components/DataTable";
import Footer from "./components/Footer";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  // Dark Mode
  const [darkMode, setDarkMode] = useState(false);

  // Mobile Sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>

      {/* Sidebar */}
      <Sidebar
      menuOpen={menuOpen}
      setMenuOpen={setMenuOpen}
/>
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="main">

        <Header
       darkMode={darkMode}
       setDarkMode={setDarkMode}
       menuOpen={menuOpen}
       setMenuOpen={setMenuOpen}
/>

        <StatsCard />

        <ChartSection />

        <UserProfile />

        <DataTable />

        <Footer />

      </div>

    </div>
  );
}

export default App;