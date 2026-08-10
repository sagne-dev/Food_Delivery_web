import express from "express";
import authMiddleware, { adminMiddleware } from "../middleware/auth.js";
import {
  listOrders,
  placeOrder,
  updateStatus,
  userOrders,
  verifyPayment,
} from "../controllers/orderController.js";

const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeOrder);
orderRouter.get("/verify", verifyPayment); // called by Chapa callback (no auth header available)
orderRouter.post("/userorders", authMiddleware, userOrders);
orderRouter.get("/list", adminMiddleware, listOrders);
orderRouter.post("/status", adminMiddleware, updateStatus);

export default orderRouter;
