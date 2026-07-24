import { useEffect, useRef, useState } from "react";
import DOMPurify from "dompurify";
import toast from "react-hot-toast";
import api from "../services/api";

const emptyTool = {
  toolCode: "",
  toolName: "",
  category: "",
  quantity: "",
  condition: "Good",
  availability: "Available",
  description: "",
};

const initialErrors = {};

function sanitizeText(value) {
  return DOMPurify.sanitize(value, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  });
}

function ToolModal({
  open,
  closeModal,
  refresh,
  tool,
}) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(emptyTool);
  const [errors, setErrors] = useState(initialErrors);

  const firstInputRef = useRef(null);
  const modalRef = useRef(null);

  const isEditing = Boolean(tool);

  useEffect(() => {
    if (!open) {
      return;
    }

    if (tool) {
      setForm({
        toolCode: sanitizeText(tool.toolCode || ""),
        toolName: sanitizeText(tool.toolName || ""),
        category: sanitizeText(tool.category || ""),
        quantity:
          tool.quantity !== undefined && tool.quantity !== null
            ? String(tool.quantity)
            : "",
        condition: tool.condition || "Good",
        availability: tool.availability || "Available",
        description: sanitizeText(tool.description || ""),
      });
    } else {
      setForm({ ...emptyTool });
    }

    setErrors({});

    const focusTimer = setTimeout(() => {
      firstInputRef.current?.focus();
    }, 100);

    return () => clearTimeout(focusTimer);
  }, [tool, open]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape" && !loading) {
        handleClose();
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
        );

        if (focusableElements.length === 0) {
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement =
          focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, loading]);

  function handleChange(event) {
    const { name, value } = event.target;

    const sanitizedValue =
      name === "toolCode" ||
      name === "toolName" ||
      name === "category" ||
      name === "description"
        ? sanitizeText(value)
        : value;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: sanitizedValue,
    }));

    if (errors[name]) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        [name]: "",
      }));
    }
  }

  function validateForm() {
    const validationErrors = {};

    const toolCode = form.toolCode.trim();
    const toolName = form.toolName.trim();
    const category = form.category.trim();
    const quantity = Number(form.quantity);

    if (!toolCode) {
      validationErrors.toolCode = "Tool code is required.";
    } else if (toolCode.length < 2) {
      validationErrors.toolCode =
        "Tool code must contain at least 2 characters.";
    } else if (toolCode.length > 30) {
      validationErrors.toolCode =
        "Tool code must not exceed 30 characters.";
    }

    if (!toolName) {
      validationErrors.toolName = "Tool name is required.";
    } else if (toolName.length < 2) {
      validationErrors.toolName =
        "Tool name must contain at least 2 characters.";
    } else if (toolName.length > 100) {
      validationErrors.toolName =
        "Tool name must not exceed 100 characters.";
    }

    if (!category) {
      validationErrors.category = "Category is required.";
    } else if (category.length < 2) {
      validationErrors.category =
        "Category must contain at least 2 characters.";
    } else if (category.length > 50) {
      validationErrors.category =
        "Category must not exceed 50 characters.";
    }

    if (!form.quantity) {
      validationErrors.quantity = "Quantity is required.";
    } else if (!Number.isInteger(quantity) || quantity < 1) {
      validationErrors.quantity =
        "Quantity must be a whole number greater than 0.";
    } else if (quantity > 1000000) {
      validationErrors.quantity =
        "Quantity must not exceed 1,000,000.";
    }

    if (form.description.trim().length > 500) {
      validationErrors.description =
        "Description must not exceed 500 characters.";
    }

    setErrors(validationErrors);

    return Object.keys(validationErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) {
      return;
    }

    const isValid = validateForm();

    if (!isValid) {
      toast.error("Please correct the highlighted fields.");

      const firstErrorField = Object.keys(errors)[0];

      if (firstErrorField) {
        document
          .getElementById(`tool-${firstErrorField}`)
          ?.focus();
      }

      return;
    }

    const payload = {
      toolCode: sanitizeText(form.toolCode.trim()),
      toolName: sanitizeText(form.toolName.trim()),
      category: sanitizeText(form.category.trim()),
      quantity: Number(form.quantity),
      condition: form.condition,
      availability: form.availability,
      description: sanitizeText(form.description.trim()),
    };

    try {
      setLoading(true);

      if (isEditing) {
        await api.put(`/tools/${tool._id}`, payload);

        console.log(
          "[Analytics] User interacted with Feature Complete CRUD - Update Tool"
        );

        toast.success("Tool updated successfully.");
      } else {
        await api.post("/tools", payload);

        console.log(
          "[Analytics] User interacted with Feature Complete CRUD - Create Tool"
        );

        toast.success("Tool added successfully.");
      }

      await refresh();

      setForm({ ...emptyTool });
      setErrors({});
      closeModal();
    } catch (error) {
      console.error("Tool save error:", error);

      if (!error.response) {
        toast.error(
          "Unable to connect to the server. Please check your internet connection and try again."
        );
      } else {
        toast.error(
          error.response?.data?.message ||
            "Unable to save the tool. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  function handleClose() {
    if (loading) {
      return;
    }

    setForm({ ...emptyTool });
    setErrors({});
    closeModal();
  }

  function handleOverlayClick(event) {
    if (
      event.target === event.currentTarget &&
      !loading
    ) {
      handleClose();
    }
  }

  if (!open) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onMouseDown={handleOverlayClick}
    >
      <div
        ref={modalRef}
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tool-modal-title"
        aria-describedby="tool-modal-description"
      >
        <div className="modal-header">
          <div>
            <h2 id="tool-modal-title">
              {isEditing ? "Edit Tool" : "Add New Tool"}
            </h2>

            <p id="tool-modal-description">
              Maintain your inventory records efficiently.
              Required fields are marked with an asterisk.
            </p>
          </div>

          <button
            type="button"
            className="close-btn"
            onClick={handleClose}
            disabled={loading}
            aria-label="Close tool form"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-busy={loading}
        >
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="tool-toolCode">
                Tool Code <span aria-hidden="true">*</span>
              </label>

              <input
                ref={firstInputRef}
                id="tool-toolCode"
                type="text"
                name="toolCode"
                placeholder="Example: TL-001"
                value={form.toolCode}
                onChange={handleChange}
                autoComplete="off"
                required
                maxLength={30}
                aria-required="true"
                aria-invalid={Boolean(errors.toolCode)}
                aria-describedby={
                  errors.toolCode
                    ? "toolCode-error"
                    : undefined
                }
                className={
                  errors.toolCode ? "input-error" : ""
                }
              />

              {errors.toolCode && (
                <span
                  id="toolCode-error"
                  className="field-error"
                  role="alert"
                >
                  {errors.toolCode}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="tool-toolName">
                Tool Name <span aria-hidden="true">*</span>
              </label>

              <input
                id="tool-toolName"
                type="text"
                name="toolName"
                placeholder="Enter tool name"
                value={form.toolName}
                onChange={handleChange}
                autoComplete="off"
                required
                maxLength={100}
                aria-required="true"
                aria-invalid={Boolean(errors.toolName)}
                aria-describedby={
                  errors.toolName
                    ? "toolName-error"
                    : undefined
                }
                className={
                  errors.toolName ? "input-error" : ""
                }
              />

              {errors.toolName && (
                <span
                  id="toolName-error"
                  className="field-error"
                  role="alert"
                >
                  {errors.toolName}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="tool-category">
                Category <span aria-hidden="true">*</span>
              </label>

              <input
                id="tool-category"
                type="text"
                name="category"
                placeholder="Electrical / Mechanical"
                value={form.category}
                onChange={handleChange}
                autoComplete="off"
                required
                maxLength={50}
                aria-required="true"
                aria-invalid={Boolean(errors.category)}
                aria-describedby={
                  errors.category
                    ? "category-error"
                    : undefined
                }
                className={
                  errors.category ? "input-error" : ""
                }
              />

              {errors.category && (
                <span
                  id="category-error"
                  className="field-error"
                  role="alert"
                >
                  {errors.category}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="tool-quantity">
                Quantity <span aria-hidden="true">*</span>
              </label>

              <input
                id="tool-quantity"
                type="number"
                min="1"
                max="1000000"
                step="1"
                name="quantity"
                placeholder="Enter quantity"
                value={form.quantity}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={Boolean(errors.quantity)}
                aria-describedby={
                  errors.quantity
                    ? "quantity-error"
                    : undefined
                }
                className={
                  errors.quantity ? "input-error" : ""
                }
              />

              {errors.quantity && (
                <span
                  id="quantity-error"
                  className="field-error"
                  role="alert"
                >
                  {errors.quantity}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="tool-condition">
                Condition
              </label>

              <select
                id="tool-condition"
                name="condition"
                value={form.condition}
                onChange={handleChange}
                aria-label="Tool condition"
              >
                <option value="Excellent">
                  Excellent
                </option>
                <option value="Good">
                  Good
                </option>
                <option value="Fair">
                  Fair
                </option>
                <option value="Damaged">
                  Damaged
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="tool-availability">
                Status
              </label>

              <select
                id="tool-availability"
                name="availability"
                value={form.availability}
                onChange={handleChange}
                aria-label="Tool availability status"
              >
                <option value="Available">
                  Available
                </option>
                <option value="Issued">
                  Issued
                </option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="tool-description">
              Description
            </label>

            <textarea
              id="tool-description"
              rows="5"
              name="description"
              placeholder="Enter a short description..."
              value={form.description}
              onChange={handleChange}
              maxLength={500}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description
                  ? "description-error"
                  : "description-help"
              }
              className={
                errors.description ? "input-error" : ""
              }
            />

            {errors.description ? (
              <span
                id="description-error"
                className="field-error"
                role="alert"
              >
                {errors.description}
              </span>
            ) : (
              <span
                id="description-help"
                className="field-help"
              >
                Maximum 500 characters.
              </span>
            )}
          </div>

          <div
            className="modal-footer"
            aria-live="polite"
          >
            <button
              type="button"
              className="btn-outline"
              onClick={handleClose}
              disabled={loading}
              aria-label="Cancel and close tool form"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              aria-label={
                loading
                  ? "Saving tool"
                  : isEditing
                  ? "Update tool"
                  : "Save new tool"
              }
            >
              {loading ? (
                <>
                  <span
                    className="btn-loader"
                    aria-hidden="true"
                  ></span>

                  <span>
                    {isEditing
                      ? "Updating..."
                      : "Saving..."}
                  </span>
                </>
              ) : isEditing ? (
                "Update Tool"
              ) : (
                "Save Tool"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ToolModal;