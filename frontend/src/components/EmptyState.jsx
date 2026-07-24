import {
  FaTools,
  FaPlus,
} from "react-icons/fa";

function EmptyState({ openModal }) {
  function handleAddFirstTool() {
    console.log(
      "[Analytics] User interacted with Feature Complete CRUD - Empty State Add Tool"
    );

    openModal();
  }

  return (
    <section
      className="empty-state"
      aria-label="Empty Inventory"
    >
      <div
        className="empty-icon"
        aria-hidden="true"
      >
        <FaTools />
      </div>

      <h2>No Tools Found</h2>

      <p>
        Your inventory is currently empty.
        <br />
        Start by adding your first tool.
      </p>

      <button
        type="button"
        className="empty-btn"
        onClick={handleAddFirstTool}
        aria-label="Add your first tool"
      >
        <FaPlus />
        <span>Add First Tool</span>
      </button>
    </section>
  );
}

export default EmptyState;