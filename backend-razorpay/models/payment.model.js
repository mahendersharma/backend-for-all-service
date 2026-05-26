// 1. Change require to import
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
    },
    paymentId: {
      type: String,
    },
    signature: {
      type: String,
    },
    price: {
      amount: {
        type: Number,
        required: true,
      },
      currency: {
        type: String,
        required: true,
      },
    },
    status: {
      type: String,
      default: "pending",
      enum: ["pending", "success", "failed"],
    },
  },
  { timestamps: true },
);

const Payment = mongoose.model("Payment", paymentSchema);

// 2. Change module.exports to export default
export default Payment;