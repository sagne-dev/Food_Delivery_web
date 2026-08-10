import express from "express";
import { addFood, listFood, removeFood } from "../controllers/foodController.js";
import upload from "../middleware/multer.js";
import { adminMiddleware } from "../middleware/auth.js";

const foodRouter = express.Router();

foodRouter.get("/list", listFood);
foodRouter.post("/add", adminMiddleware, upload.single("image"), addFood);
foodRouter.post("/remove", adminMiddleware, removeFood);

export default foodRouter;
