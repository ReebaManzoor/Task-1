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

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>

      <Sidebar />

      <div className="main">

        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <StatsCard />

        <ChartSection darkMode={darkMode} />
        
        <UserProfile />

        <DataTable />

        <Footer />

      </div>

    </div>
  );
}

export default App;