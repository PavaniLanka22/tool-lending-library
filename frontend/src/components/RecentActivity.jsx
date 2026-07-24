import {
  FaTools,
  FaPlusCircle,
  FaEdit,
  FaTrash,
  FaHistory,
} from "react-icons/fa";

function RecentActivity({ tools = [] }) {
  const recentTools = [...tools]
    .sort((a, b) => {
      const dateA = new Date(
        a.updatedAt || a.createdAt || 0
      ).getTime();

      const dateB = new Date(
        b.updatedAt || b.createdAt || 0
      ).getTime();

      return dateB - dateA;
    })
    .slice(0, 5);

  function getActivityIcon(tool) {
    if (tool.updatedAt && tool.updatedAt !== tool.createdAt) {
      return <FaEdit />;
    }

    return <FaPlusCircle />;
  }

  function getActivityText(tool) {
    if (tool.updatedAt && tool.updatedAt !== tool.createdAt) {
      return "Tool record updated";
    }

    return "New tool added to inventory";
  }

  function formatDate(tool) {
    const dateValue =
      tool.updatedAt ||
      tool.createdAt;

    if (!dateValue) {
      return "Recently";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "Recently";
    }

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  return (
    <section
      className="recent-activity-card"
      aria-label="Recent Activity"
    >
      <div className="recent-activity-header">
        <div>
          <span className="activity-eyebrow">
            Activity
          </span>

          <h2>Recent Activity</h2>

          <p>
            Latest inventory updates and changes.
          </p>
        </div>

        <div className="activity-header-icon">
          <FaHistory />
        </div>
      </div>

      {recentTools.length === 0 ? (
        <div className="activity-empty">
          <div className="activity-empty-icon">
            <FaTools />
          </div>

          <h3>No Recent Activity</h3>

          <p>
            Add your first tool to start tracking
            inventory activity.
          </p>
        </div>
      ) : (
        <div className="activity-list">
          {recentTools.map((tool) => (
            <div
              className="activity-item"
              key={tool._id}
            >
              <div className="activity-icon">
                {getActivityIcon(tool)}
              </div>

              <div className="activity-content">
                <h4>
                  {tool.toolName || "Unnamed Tool"}
                </h4>

                <p>
                  {getActivityText(tool)}
                </p>

                <span>
                  {formatDate(tool)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default RecentActivity;