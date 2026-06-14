import db from "./db.js";

export async function seedData() {
  const users = await db.getAll("users");
  if (users.length === 0) {
    const admin = {
      id: "1",
      name: process.env.ADMIN_NAME || "Admin",
      email: process.env.ADMIN_EMAIL || "admin@mazeedahandco.com",
      role: "Admin",
      status: "Active",
      password: process.env.ADMIN_PASSWORD || "password",
    };
    await db.create("users", admin);
    console.log("Default admin user created");
  }
}
