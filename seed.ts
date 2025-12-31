import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./src/models/User";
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

    const email = "admin@nanu.com";
    const password = "password123";

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("Admin user already exists");
      // Optional: reset password if needed
      // existingUser.password = await bcrypt.hash(password, 10);
      // await existingUser.save();
      // console.log("Password reset");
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
