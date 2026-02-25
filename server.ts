import express from "express";
import { createServer as createViteServer } from "vite";
import multer from "multer";
import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const app = express();
const PORT = 3000;

// Ensure uploads directory exists
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Database setup
const db = new Database("nextra.db");
db.exec(`
  CREATE TABLE IF NOT EXISTS pdfs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    filename TEXT NOT NULL,
    upload_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    downloads INTEGER DEFAULT 0
  )
`);

// Migration for existing databases
try {
  db.exec("ALTER TABLE pdfs ADD COLUMN downloads INTEGER DEFAULT 0");
} catch (e) {
  // Column already exists, ignore error
}

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  },
});

// API Routes
app.use(express.json());

// Get all PDFs
app.get("/api/pdfs", (req, res) => {
  try {
    const pdfs = db.prepare("SELECT * FROM pdfs ORDER BY upload_date DESC").all();
    res.json(pdfs);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch PDFs" });
  }
});

// Increment PDF download count
app.post("/api/pdfs/:id/download", (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    db.prepare("UPDATE pdfs SET downloads = downloads + 1 WHERE id = ?").run(id);
    res.json({ success: true });
  } catch (error) {
    console.error("Failed to update download count:", error);
    res.status(500).json({ error: "Failed to update download count" });
  }
});

// Upload a PDF
app.post("/api/pdfs", upload.single("pdf"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const title = req.body.title || req.file.originalname;
    const filename = req.file.filename;

    const stmt = db.prepare("INSERT INTO pdfs (title, filename) VALUES (?, ?)");
    const info = stmt.run(title, filename);

    res.status(201).json({
      id: info.lastInsertRowid,
      title,
      filename,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to upload PDF" });
  }
});

// Delete a PDF
app.delete("/api/pdfs/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const pdf = db.prepare("SELECT filename FROM pdfs WHERE id = ?").get(id) as { filename: string } | undefined;

    if (!pdf) {
      return res.status(404).json({ error: "PDF not found" });
    }

    // Delete file
    const filePath = path.join(uploadsDir, pdf.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete from db
    db.prepare("DELETE FROM pdfs WHERE id = ?").run(id);

    res.json({ success: true });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ error: "Failed to delete PDF" });
  }
});

// Serve uploaded files
app.use("/uploads", express.static(uploadsDir));

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
