import "./Sidebar.css";
import {
  FaHome,
  FaChartBar,
  FaUsers,
  FaClipboardList,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar({ menuOpen, setMenuOpen }) {
  return (
    <>
<div className={`sidebar ${menuOpen ? "show" : ""}`}>

      <div className="logo">
        <div className="logo-mark">A/</div>
        <div>
          <h2>AdminPanel</h2>
          <span>OPS CONSOLE</span>
        </div>
      </div>

      <ul className="menu">
        <li className="active">
          <FaHome className="icon" />
          <span>Dashboard</span>
        </li>

        <li>
          <FaChartBar className="icon" />
          <span>Analytics</span>
        </li>

        <li>
          <FaUsers className="icon" />
          <span>Users</span>
        </li>

        <li>
          <FaClipboardList className="icon" />
          <span>Reports</span>
        </li>

        <li>
          <FaCog className="icon" />
          <span>Settings</span>
        </li>
      </ul>

      <div className="logout">
        <FaSignOutAlt className="icon" />
        <span>Logout</span>
      </div>

    </div>

{menuOpen && (
<div
className="sidebar-overlay"
onClick={() => setMenuOpen(false)}
></div>
)}
</>
  );
}

export default Sidebar;