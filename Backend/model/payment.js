const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true
    },
    subscription: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subscription"
    },
    amount: { type: Number, required: true },
    method: {
      type: String,
      enum: ["cash", "card", "mobile", "bank"],
      default: "cash"
    },
    status: {
      type: String,
      enum: ["paid", "pending", "failed"],
      default: "paid"
    },
    paidAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);