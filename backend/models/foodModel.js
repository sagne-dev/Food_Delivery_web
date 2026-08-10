import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true }, // stored in ETB (Birr)
    image: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Traditional Ethiopian",
        "Vegetarian Fasting (Yetsom)",
        "Grilled & Meat (Tibs/Kitfo)",
        "Pizza",
        "Burger",
        "Pasta & Sides",
        "Drinks & Juices",
        "Desserts",
      ],
    },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const foodModel = mongoose.models.food || mongoose.model("food", foodSchema);

export default foodModel;
