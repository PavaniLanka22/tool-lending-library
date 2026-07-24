import {
  FaBoxOpen,
  FaEdit,
  FaTrash
} from "react-icons/fa";

function ToolCard({
  tool,
  onEdit,
  onDelete
}) {

  const statusClass =
    tool.availability === "Available"
      ? "status available"
      : "status issued";

  return (

    <div className="tool-card">

      <div className="tool-header">

        <div>

          <h3>{tool.toolName}</h3>

          <p>{tool.toolCode}</p>

        </div>

        <FaBoxOpen className="tool-icon"/>

      </div>

      <div className="tool-body">

        <p>

          <strong>Category</strong>

          {tool.category}

        </p>

        <p>

          <strong>Condition</strong>

          {tool.condition}

        </p>

        <p>

          <strong>Quantity</strong>

          {tool.quantity}

        </p>

      </div>

      <div className="tool-footer">

        <span className={statusClass}>

          {tool.availability}

        </span>

        <div className="tool-actions">

          <button
            className="edit-btn"
            onClick={() => onEdit(tool)}
          >
            <FaEdit />

            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => onDelete(tool)}
          >
            <FaTrash />

            Delete
          </button>

        </div>

      </div>

    </div>

  );

}

export default ToolCard;