import express from "express";
import { adminMiddleware } from "../middleware/auth.js";
import { getAllUsers, getDashboardStats } from "../controllers/adminController.js";

const adminRouter = express.Router();

adminRouter.get("/stats", adminMiddleware, getDashboardStats);
adminRouter.get("/users", adminMiddleware, getAllUsers);

export default adminRouter;
