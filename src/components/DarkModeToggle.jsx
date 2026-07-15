import { FaMoon, FaSun } from "react-icons/fa";
import "./DarkModeToggle.css";

function DarkModeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      className="dark-toggle"
      onClick={() => setDarkMode(!darkMode)}
    >
      {darkMode ? <FaSun /> : <FaMoon />}
    </button>
  );
}

export default DarkModeToggle;