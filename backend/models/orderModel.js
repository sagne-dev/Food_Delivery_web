import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    items: { type: Array, required: true },
    amount: { type: Number, required: true }, // total in ETB
    address: { type: Object, required: true },
    phone: { type: String, required: true },
    status: {
      type: String,
      default: "Order Placed",
      enum: [
        "Order Placed",
        "Preparing",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
      ],
    },
    payment: { type: Boolean, default: false }, // true once Chapa confirms payment
    paymentMethod: { type: String, default: "chapa" },
    txRef: { type: String, unique: true, sparse: true }, // Chapa transaction reference
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const orderModel = mongoose.models.order || mongoose.model("order", orderSchema);

export default orderModel;
