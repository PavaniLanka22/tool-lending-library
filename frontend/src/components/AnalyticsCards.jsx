import {
  FaBoxes,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
} from "react-icons/fa";

function AnalyticsCards({ tools = [] }) {
  const totalQuantity = tools.reduce(
    (total, tool) => total + Number(tool.quantity || 0),
    0
  );

  const availableQuantity = tools
    .filter((tool) => tool.availability === "Available")
    .reduce(
      (total, tool) => total + Number(tool.quantity || 0),
      0
    );

  const issuedQuantity = tools
    .filter((tool) => tool.availability === "Issued")
    .reduce(
      (total, tool) => total + Number(tool.quantity || 0),
      0
    );

  const damagedQuantity = tools
    .filter(
      (tool) =>
        String(tool.condition || "").toLowerCase() ===
        "damaged"
    )
    .reduce(
      (total, tool) => total + Number(tool.quantity || 0),
      0
    );

  const analytics = [
    {
      title: "Total Inventory",
      value: totalQuantity,
      subtitle: "Total tool units",
      icon: <FaBoxes />,
      className: "green",
    },
    {
      title: "Available Units",
      value: availableQuantity,
      subtitle: "Currently available",
      icon: <FaCheckCircle />,
      className: "blue",
    },
    {
      title: "Issued Units",
      value: issuedQuantity,
      subtitle: "Currently on loan",
      icon: <FaClock />,
      className: "orange",
    },
    {
      title: "Damaged Units",
      value: damagedQuantity,
      subtitle: "Require attention",
      icon: <FaExclamationTriangle />,
      className: "purple",
    },
  ];

  return (
    <section
      className="analytics-grid"
      aria-label="Inventory Analytics"
    >
      {analytics.map((item) => (
        <article
          className="analytics-card"
          key={item.title}
        >
          <div
            className={`analytics-icon ${item.className}`}
            aria-hidden="true"
          >
            {item.icon}
          </div>

          <div className="analytics-content">
            <span>{item.title}</span>

            <h2>{item.value}</h2>

            <small>{item.subtitle}</small>
          </div>
        </article>
      ))}
    </section>
  );
}

export default AnalyticsCards;