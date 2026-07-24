import {
  FaEdit,
  FaTrash,
  FaTools,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

function ToolTable({
  tools,
  onEdit,
  onDelete,
}) {
  function handleEdit(tool) {
    console.log(
      "[Analytics] User interacted with Feature Complete CRUD - Edit"
    );

    onEdit(tool);
  }

  function handleDelete(tool) {
    console.log(
      "[Analytics] User interacted with Feature Complete CRUD - Delete"
    );

    onDelete(tool);
  }

  return (
    <div className="table-card">
      <table className="tool-table">
        <caption className="sr-only">
          Tool inventory list with category, quantity, condition,
          availability status, and available actions.
        </caption>

        <thead>
          <tr>
            <th scope="col">Tool</th>

            <th scope="col">Category</th>

            <th scope="col">Quantity</th>

            <th scope="col">Condition</th>

            <th scope="col">Status</th>

            <th
              scope="col"
              className="action-column"
            >
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {tools.map((tool) => {
            const conditionClass = String(
              tool.condition || "unknown"
            )
              .toLowerCase()
              .replace(/\s+/g, "-");

            const isAvailable =
              tool.availability === "Available";

            return (
              <tr key={tool._id}>
                <td>
                  <div className="tool-info">
                    <div
                      className="tool-icon"
                      aria-hidden="true"
                    >
                      <FaTools />
                    </div>

                    <div className="tool-details">
                      <h4 className="tool-name">
                        {tool.toolName}
                      </h4>

                      <span className="tool-code">
                        {tool.toolCode}
                      </span>
                    </div>
                  </div>
                </td>

                <td>
                  <span className="category-pill">
                    {tool.category}
                  </span>
                </td>

                <td>
                  <span className="quantity-value">
                    {tool.quantity}
                  </span>
                </td>

                <td>
                  <span
                    className={`condition-badge ${conditionClass}`}
                  >
                    {tool.condition}
                  </span>
                </td>

                <td>
                  {isAvailable ? (
                    <span className="status-badge status-available">
                      <FaCheckCircle
                        aria-hidden="true"
                      />

                      <span>Available</span>
                    </span>
                  ) : (
                    <span className="status-badge status-issued">
                      <FaTimesCircle
                        aria-hidden="true"
                      />

                      <span>Issued</span>
                    </span>
                  )}
                </td>

                <td>
                  <div className="action-buttons">
                    <button
                      type="button"
                      className="action-btn edit-btn"
                      title={`Edit ${tool.toolName}`}
                      aria-label={`Edit ${tool.toolName}`}
                      onClick={() => handleEdit(tool)}
                    >
                      <FaEdit
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      className="action-btn delete-btn"
                      title={`Delete ${tool.toolName}`}
                      aria-label={`Delete ${tool.toolName}`}
                      onClick={() =>
                        handleDelete(tool)
                      }
                    >
                      <FaTrash
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ToolTable;