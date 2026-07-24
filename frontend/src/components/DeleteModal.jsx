import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FaTrashAlt,
  FaExclamationTriangle,
} from "react-icons/fa";
import api from "../services/api";

function DeleteModal({
  open,
  closeModal,
  refresh,
  tool,
}) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape" && !loading) {
        closeModal();
      }
    }

    if (open) {
      document.addEventListener(
        "keydown",
        handleEscape
      );
    }

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [open, loading, closeModal]);

  if (!open || !tool) return null;

  async function handleDelete() {
    if (loading) return;

    try {
      setLoading(true);

      await api.delete(`/tools/${tool._id}`);

      console.log(
        "[Analytics] User interacted with Feature Complete CRUD - Delete Tool"
      );

      toast.success(
        `${tool.toolName} deleted successfully`
      );

      await refresh();

      closeModal();

    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Unable to delete tool. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-title"
      aria-describedby="delete-description"
    >
      <div className="delete-modal">

        <div
          className="delete-icon"
          aria-hidden="true"
        >
          <FaExclamationTriangle />
        </div>

        <h2 id="delete-title">
          Delete Tool
        </h2>

        <p id="delete-description">
          You are about to permanently remove
          <strong> "{tool.toolName}" </strong>
          from the inventory.
          <br />
          This action cannot be undone.
        </p>

        <div className="delete-actions">

          <button
            type="button"
            className="btn-outline"
            onClick={closeModal}
            disabled={loading}
            aria-label="Cancel deleting tool"
          >
            Cancel
          </button>

          <button
            type="button"
            className="btn-danger"
            onClick={handleDelete}
            disabled={loading}
            aria-label={`Delete ${tool.toolName}`}
            aria-busy={loading}
          >
            {loading ? (
              <>
                <span
                  className="btn-loader"
                  aria-hidden="true"
                />

                Deleting...
              </>
            ) : (
              <>
                <FaTrashAlt
                  aria-hidden="true"
                />

                Delete Tool
              </>
            )}
          </button>

        </div>

      </div>
    </div>
  );
}

export default DeleteModal;