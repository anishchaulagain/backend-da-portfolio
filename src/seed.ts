import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User";
import bcrypt from "bcryptjs";

dotenv.config();

const seedAdmin = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || "";
    if (!mongoURI) {
        throw new Error("MONGODB_URI is missing");
    }
    await mongoose.connect(mongoURI);
    console.log("Connected to MongoDB");

    const email = process.env.ADMIN_EMAIL || "";
    const password = process.env.ADMIN_PASSWORD || "";

    if (!email || !password) {
      throw new Error("ADMIN_EMAIL or ADMIN_PASSWORD is missing");
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("Admin user already exists");
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({ email, password: hashedPassword, role: "admin" });
      await newUser.save();
      console.log("Admin user created successfully");
    }

    process.exit(0);
  } catch (error) {
    console.error("Error seeding admin:", error);
    process.exit(1);
  }
};

seedAdmin();
