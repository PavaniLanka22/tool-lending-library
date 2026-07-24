import {
  FaChartBar,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
} from "react-icons/fa";

function InventoryChart({ tools = [] }) {
  const available = tools.filter(
    (tool) => tool.availability === "Available"
  ).length;

  const issued = tools.filter(
    (tool) => tool.availability === "Issued"
  ).length;

  const damaged = tools.filter(
    (tool) =>
      String(tool.condition || "").toLowerCase() ===
      "damaged"
  ).length;

  const total = tools.length;

  const getPercentage = (value) => {
    if (total === 0) return 0;

    return Math.round((value / total) * 100);
  };

  const chartData = [
    {
      label: "Available",
      value: available,
      percentage: getPercentage(available),
      icon: <FaCheckCircle />,
      className: "chart-available",
    },
    {
      label: "Issued",
      value: issued,
      percentage: getPercentage(issued),
      icon: <FaClock />,
      className: "chart-issued",
    },
    {
      label: "Damaged",
      value: damaged,
      percentage: getPercentage(damaged),
      icon: <FaExclamationTriangle />,
      className: "chart-damaged",
    },
  ];

  return (
    <section
      className="chart-card"
      aria-label="Inventory Status Overview"
    >
      <div className="chart-header">
        <div>
          <span className="chart-eyebrow">
            Inventory Overview
          </span>

          <h2>Tool Status</h2>

          <p>
            Current distribution of your tool inventory.
          </p>
        </div>

        <div className="chart-header-icon">
          <FaChartBar />
        </div>
      </div>

      <div className="chart-summary">
        <strong>{total}</strong>

        <span>Total Tools</span>
      </div>

      <div className="chart-bars">
        {chartData.map((item) => (
          <div
            className="chart-row"
            key={item.label}
          >
            <div className="chart-row-header">
              <div className="chart-label">
                <span
                  className={`chart-status-icon ${item.className}`}
                >
                  {item.icon}
                </span>

                <span>{item.label}</span>
              </div>

              <strong>
                {item.value}
              </strong>
            </div>

            <div className="chart-track">
              <div
                className={`chart-progress ${item.className}`}
                style={{
                  width: `${item.percentage}%`,
                }}
              />
            </div>

            <span className="chart-percentage">
              {item.percentage}% of inventory
            </span>
          </div>
        ))}
      </div>

      {total === 0 && (
        <div className="chart-empty">
          No inventory data available yet.
        </div>
      )}
    </section>
  );
}

export default InventoryChart;