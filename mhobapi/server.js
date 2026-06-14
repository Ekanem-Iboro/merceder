import "dotenv/config";
import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";
import { createTables } from "./src/data/db.js";
import { seedData } from "./src/data/seed.js";

import authRoutes from "./src/routes/auth.js";
import leadsRoutes from "./src/routes/leads.js";
import servicesRoutes from "./src/routes/services.js";
import blogRoutes from "./src/routes/blog.js";
import usersRoutes from "./src/routes/users.js";
import settingsRoutes from "./src/routes/settings.js";
import contentRoutes from "./src/routes/content.js";
import portfolioRoutes from "./src/routes/portfolio.js";

const app = express();
const PORT = process.env.PORT || 3001;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(7)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error(
          "Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.",
        ),
      );
    }
  },
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Serve uploaded images
app.use("/uploads", express.static(uploadsDir));

// Auto-create tables and bootstrap on startup
(async () => {
  try {
    await createTables();
    await seedData();
    console.log("Database initialized successfully");
  } catch (err) {
    console.error("Database initialization failed:", err);
    process.exit(1);
  }
})();

app.use("/api/auth", authRoutes);
app.use("/api/leads", leadsRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/blog-posts", blogRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/portfolio", portfolioRoutes);

// Image upload endpoint
app.post("/api/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }
  const imageUrl = `/uploads/${req.file.filename}`;
  res.json({ imageUrl, filename: req.file.filename });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Mazeedahandco API running on http://localhost:${PORT}`);
});
