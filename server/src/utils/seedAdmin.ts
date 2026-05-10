import bcrypt from "bcryptjs";
import User from "../models/User";

export const createAdminIfNotExists = async () => {
  try {
    const adminEmail = "admin@gmail.com";

    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log("👑 Admin already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = new User({
      username: "Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
    });

    await admin.save();

    console.log("👑 Admin created successfully");
  } catch (error) {
    console.log("Seed admin error:", error);
  }
};