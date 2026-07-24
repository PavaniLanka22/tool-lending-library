import {
  FaTools,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
} from "react-icons/fa";

function StatsCards({ tools = [] }) {
  const totalTools = tools.length;

  const totalQuantity = tools.reduce(
    (total, tool) => total + Number(tool.quantity || 0),
    0
  );

  const availableTools = tools.filter(
    (tool) => tool.availability === "Available"
  ).length;

  const issuedTools = tools.filter(
    (tool) => tool.availability === "Issued"
  ).length;

  const damagedTools = tools.filter(
    (tool) =>
      String(tool.condition || "").toLowerCase() === "damaged"
  ).length;

  const stats = [
    {
      title: "Total Tools",
      value: totalTools,
      subtitle: `${totalQuantity} total items`,
      icon: <FaTools />,
      className: "stat-blue",
    },
    {
      title: "Available",
      value: availableTools,
      subtitle: "Ready for lending",
      icon: <FaCheckCircle />,
      className: "stat-green",
    },
    {
      title: "Issued",
      value: issuedTools,
      subtitle: "Currently issued",
      icon: <FaClock />,
      className: "stat-orange",
    },
    {
      title: "Damaged",
      value: damagedTools,
      subtitle: "Needs attention",
      icon: <FaExclamationTriangle />,
      className: "stat-red",
    },
  ];

  return (
    <section
      className="stats-grid"
      aria-label="Inventory Statistics"
    >
      {stats.map((stat) => (
        <div
          className={`stat-card ${stat.className}`}
          key={stat.title}
        >
          <div className="stat-icon">
            {stat.icon}
          </div>

          <div className="stat-content">
            <span className="stat-title">
              {stat.title}
            </span>

            <h2 className="stat-value">
              {stat.value}
            </h2>

            <p className="stat-subtitle">
              {stat.subtitle}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default StatsCards;