import "./StatsCard.css";
import {
  FaUsers,
  FaShoppingCart,
  FaDollarSign,
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";

function StatsCard() {

  const stats = [
    {
      title: "Total Users",
      value: "2,250",
      growth: "+12%",
      period: "vs. last month",
      trend: "up",
      icon: <FaUsers />,
      accent: "#3049E0",
      accentSoft: "#E7EAFC",
    },
    {
      title: "Orders",
      value: "897",
      growth: "+8%",
      period: "vs. last month",
      trend: "up",
      icon: <FaShoppingCart />,
      accent: "#E28328",
      accentSoft: "#FBEBD9",
    },
    {
      title: "Revenue",
      value: "$24,580",
      growth: "+15%",
      period: "vs. last month",
      trend: "up",
      icon: <FaDollarSign />,
      accent: "#1B9B67",
      accentSoft: "#DCF3E7",
    },
    {
      title: "Sales",
      value: "640",
      growth: "-4%",
      period: "vs. last month",
      trend: "down",
      icon: <FaChartLine />,
      accent: "#DD4B41",
      accentSoft: "#FBE4E2",
    }
  ];

  return (
    <div className="stats-container">

      {stats.map((item, index) => (
        <div
          className="card"
          key={index}
          style={{
            "--card-accent": item.accent,
            "--card-accent-soft": item.accentSoft,
          }}
        >

          <div className="card-top">
            <div className="card-icon">
              {item.icon}
            </div>

            <div className={`card-trend ${item.trend === "down" ? "down" : ""}`}>
              {item.trend === "down" ? <FaArrowDown /> : <FaArrowUp />}
              {item.growth}
            </div>
          </div>

          <div className="card-info">
            <h3>{item.title}</h3>
            <h2>{item.value}</h2>
            <p className="card-period">{item.period}</p>
          </div>

        </div>
      ))}

    </div>
  );
}

export default StatsCard;
