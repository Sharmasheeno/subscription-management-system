const mongoose = require("mongoose");
const planSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    duration: { type: String, required: true },
    description: { type: String, default: "" },
    features: { type: [String], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Plan", planSchema);