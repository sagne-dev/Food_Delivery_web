// One-time setup script.
// Run with:  node seed.js
// Creates one admin login and a starter menu of Ethiopian + adapted dishes.
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import userModel from "./models/userModel.js";
import foodModel from "./models/foodModel.js";

const ADMIN_EMAIL = "admin@yourfoodapp.com";
const ADMIN_PASSWORD = "Admin@12345"; // change this after first login

const sampleFoods = [
  {
    name: "Doro Wat",
    description: "Slow-simmered spicy chicken stew in berbere sauce, served with hard-boiled egg and injera.",
    price: 350,
    category: "Traditional Ethiopian",
    image: "placeholder-food.jpg",
  },
  {
    name: "Tibs (Beef)",
    description: "Pan-seared beef cubes sautéed with onions, peppers, rosemary, and garlic.",
    price: 320,
    category: "Grilled & Meat (Tibs/Kitfo)",
    image: "placeholder-food.jpg",
  },
  {
    name: "Kitfo",
    description: "Minced raw or lightly cooked beef seasoned with mitmita and niter kibbeh, served with ayib.",
    price: 380,
    category: "Grilled & Meat (Tibs/Kitfo)",
    image: "placeholder-food.jpg",
  },
  {
    name: "Shiro Wat",
    description: "Rich, creamy chickpea flour stew simmered with garlic, onion, and berbere spice.",
    price: 220,
    category: "Vegetarian Fasting (Yetsom)",
    image: "placeholder-food.jpg",
  },
  {
    name: "Beyaynetu (Fasting Platter)",
    description: "A colorful combination platter of lentils, cabbage, beets, and greens served on injera.",
    price: 280,
    category: "Vegetarian Fasting (Yetsom)",
    image: "placeholder-food.jpg",
  },
  {
    name: "Margherita Pizza",
    description: "Classic pizza with tomato sauce, fresh mozzarella, and basil on a hand-tossed crust.",
    price: 300,
    category: "Pizza",
    image: "placeholder-food.jpg",
  },
  {
    name: "Spicy Chicken Pizza (Berbere Fusion)",
    description: "A local twist: mozzarella, grilled chicken, and a berbere-infused tomato sauce.",
    price: 340,
    category: "Pizza",
    image: "placeholder-food.jpg",
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy beef patty, cheddar, lettuce, tomato, and house sauce in a toasted bun.",
    price: 250,
    category: "Burger",
    image: "placeholder-food.jpg",
  },
  {
    name: "Spicy Awaze Chicken Burger",
    description: "Crispy chicken burger glazed with awaze sauce, pickles, and spicy mayo.",
    price: 270,
    category: "Burger",
    image: "placeholder-food.jpg",
  },
  {
    name: "Creamy Alfredo Pasta",
    description: "Fettuccine tossed in a rich, creamy parmesan sauce with grilled chicken.",
    price: 290,
    category: "Pasta & Sides",
    image: "placeholder-food.jpg",
  },
  {
    name: "Fresh Avocado Juice",
    description: "Thick, chilled avocado juice, a classic Ethiopian favorite.",
    price: 90,
    category: "Drinks & Juices",
    image: "placeholder-food.jpg",
  },
  {
    name: "Spris (Layered Fruit Juice)",
    description: "Layered mixed fruit juice — mango, avocado, papaya, and guava.",
    price: 110,
    category: "Drinks & Juices",
    image: "placeholder-food.jpg",
  },
  {
    name: "Baklava",
    description: "Sweet, flaky pastry layered with nuts and honey syrup.",
    price: 130,
    category: "Desserts",
    image: "placeholder-food.jpg",
  },
];

const run = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB Atlas for seeding...");

  const existingAdmin = await userModel.findOne({ email: ADMIN_EMAIL });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await userModel.create({
      name: "Admin",
      email: ADMIN_EMAIL,
      password: hashedPassword,
      role: "admin",
    });
    console.log(`Admin account created -> email: ${ADMIN_EMAIL} | password: ${ADMIN_PASSWORD}`);
  } else {
    console.log("Admin account already exists, skipping.");
  }

  const foodCount = await foodModel.countDocuments({});
  if (foodCount === 0) {
    await foodModel.insertMany(sampleFoods);
    console.log(`Inserted ${sampleFoods.length} sample menu items.`);
  } else {
    console.log("Food items already exist, skipping sample menu insert.");
  }

  console.log("Seeding complete.");
  process.exit(0);
};

run().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
