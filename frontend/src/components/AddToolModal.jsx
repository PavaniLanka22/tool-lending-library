import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function AddToolModal({
  isOpen,
  onClose,
  onCreated,
}) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    toolCode: "",
    toolName: "",
    category: "",
    quantity: "",
    condition: "Good",
    availability: "Available",
    description: "",
  });

  if (!isOpen) return null;

  const changeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (
      !form.toolCode ||
      !form.toolName ||
      !form.category ||
      !form.quantity
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5000/api/tools",
        form
      );

      toast.success("Tool Added Successfully");

      onCreated();

      onClose();

      setForm({
        toolCode: "",
        toolName: "",
        category: "",
        quantity: "",
        condition: "Good",
        availability: "Available",
        description: "",
      });
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Unable to create tool"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <div className="modal-header">
          <h2>Add New Tool</h2>

          <button
            onClick={onClose}
            className="close-btn"
          >
            ✕
          </button>
        </div>

        <form onSubmit={submitHandler}>

          <div className="grid-two">

            <input
              name="toolCode"
              placeholder="Tool Code"
              value={form.toolCode}
              onChange={changeHandler}
            />

            <input
              name="toolName"
              placeholder="Tool Name"
              value={form.toolName}
              onChange={changeHandler}
            />

            <input
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={changeHandler}
            />

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={form.quantity}
              onChange={changeHandler}
            />

            <select
              name="condition"
              value={form.condition}
              onChange={changeHandler}
            >
              <option>Excellent</option>
              <option>Good</option>
              <option>Fair</option>
              <option>Damaged</option>
            </select>

            <select
              name="availability"
              value={form.availability}
              onChange={changeHandler}
            >
              <option>Available</option>
              <option>Issued</option>
            </select>

          </div>

          <textarea
            rows="4"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={changeHandler}
          />

          <div className="modal-actions">

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              className="save-btn"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Tool"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddToolModal;