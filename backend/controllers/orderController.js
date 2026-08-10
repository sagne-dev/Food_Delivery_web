import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import axios from "axios";

const CHAPA_BASE_URL = process.env.CHAPA_BASE_URL || "https://api.chapa.co/v1";
const chapaHeaders = () => ({
  Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
  "Content-Type": "application/json",
});

// POST /api/order/place  (logged in user)
// Creates the order in DB, then initializes a Chapa transaction and returns the checkout_url
const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address, phone } = req.body;
    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const txRef = `foodapp-${userId}-${Date.now()}`;

    const newOrder = new orderModel({
      userId,
      items,
      amount,
      address,
      phone,
      txRef,
    });
    await newOrder.save();
    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    const [firstName, ...rest] = (user.name || "Customer").split(" ");

    const chapaResponse = await axios.post(
      `${CHAPA_BASE_URL}/transaction/initialize`,
      {
        amount: amount.toString(),
        currency: "ETB",
        email: user.email,
        first_name: firstName || "Customer",
        last_name: rest.join(" ") || "User",
        phone_number: phone,
        tx_ref: txRef,
        callback_url: `${process.env.BACKEND_URL}/api/order/verify?tx_ref=${txRef}`,
        return_url: `${process.env.FRONTEND_URL}/verify?tx_ref=${txRef}`,
        customization: {
          title: "Food Order",
          description: "Payment for your food delivery order",
        },
      },
      { headers: chapaHeaders() }
    );

    if (chapaResponse.data.status === "success") {
      res.json({ success: true, checkout_url: chapaResponse.data.data.checkout_url, orderId: newOrder._id });
    } else {
      await orderModel.findByIdAndDelete(newOrder._id);
      res.status(500).json({ success: false, message: "Could not start payment, please try again" });
    }
  } catch (error) {
    console.error(error?.response?.data || error.message);
    res.status(500).json({ success: false, message: "Error placing order" });
  }
};

// GET /api/order/verify?tx_ref=xxxx
// Called by Chapa's callback AND by the frontend's return page to confirm payment status
const verifyPayment = async (req, res) => {
  try {
    const { tx_ref } = req.query;
    if (!tx_ref) {
      return res.status(400).json({ success: false, message: "Missing transaction reference" });
    }

    const verifyResponse = await axios.get(`${CHAPA_BASE_URL}/transaction/verify/${tx_ref}`, {
      headers: chapaHeaders(),
    });

    const order = await orderModel.findOne({ txRef: tx_ref });
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (verifyResponse.data.status === "success" && verifyResponse.data.data.status === "success") {
      order.payment = true;
      order.status = "Preparing";
      await order.save();
      return res.json({ success: true, message: "Payment verified", order });
    } else {
      return res.json({ success: false, message: "Payment not completed", order });
    }
  } catch (error) {
    console.error(error?.response?.data || error.message);
    res.status(500).json({ success: false, message: "Error verifying payment" });
  }
};

// POST /api/order/userorders  (logged in user - order history)
const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.body.userId }).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching your orders" });
  }
};

// GET /api/order/list  (admin only)
const listOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({}).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching orders" });
  }
};

// POST /api/order/status  (admin only)
const updateStatus = async (req, res) => {
  try {
    await orderModel.findByIdAndUpdate(req.body.orderId, { status: req.body.status });
    res.json({ success: true, message: "Order status updated" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error updating status" });
  }
};

export { placeOrder, verifyPayment, userOrders, listOrders, updateStatus };
