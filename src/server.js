require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();

// In dev, allow localhost:5173 (Vite's default port). In production,
// set FRONTEND_URL to your deployed Vercel URL so only your own frontend
// can call this API from a browser - allowing every origin (cors() with
// no options) is fine for local testing but sloppy once this is public.
const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
  })
);
app.use(express.json()); // lets req.body parse incoming JSON automatically

// Mount routes under clear prefixes
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);

// Simple health check — useful for confirming the server is alive,
// and required by some free hosting platforms (e.g. Render) to know
// your service is up.
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
