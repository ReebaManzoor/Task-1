import "./Header.css";
import profile from "../assets/profile.png";
import DarkModeToggle from "./DarkModeToggle";
import {
FaSearch,
FaBell,
FaBars
} from "react-icons/fa";

function Header({
darkMode,
setDarkMode,
menuOpen,
setMenuOpen
}) {
  return (
    <header className="header">

      <div className="header-left">

<button
className="menu-btn"
onClick={() => setMenuOpen(true)}
>
<FaBars />
</button>

<span className="live-pill">
          <span className="live-dot" />
          LIVE
        </span>

        <div className="search-box">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search..." />
        </div>
      </div>

      <div className="header-right">

  
  <DarkModeToggle
    darkMode={darkMode}
    setDarkMode={setDarkMode}
  />

  <button className="icon-btn">
    <FaBell />
    <span className="notif-dot" />
  </button>

  <div className="user-info">
    <img
      src={profile}
      alt="User"
      className="header-profile"
    />
    <div>
      <h4>Reeba Manzoor</h4>
      <p>Frontend Intern</p>
    </div>
  </div>

</div>

    </header>
  );
}

export default Header;