const mongoose = require("mongoose");

const toolSchema = new mongoose.Schema(
  {
    toolCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    toolName: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 0,
    },

    condition: {
      type: String,
      enum: ["Excellent", "Good", "Fair", "Damaged"],
      default: "Good",
    },

    availability: {
      type: String,
      enum: ["Available", "Issued"],
      default: "Available",
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Tool", toolSchema);