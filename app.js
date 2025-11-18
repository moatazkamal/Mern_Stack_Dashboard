require("dotenv").config();
require("express-async-errors");

const express = require("express");
const cors = require("cors");
const connectDB = require("./db/connect");
const userRouter = require("./routes/user");

const app = express();

// middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173", // Vite dev server
    credentials: true
  })
);

// health check
app.get("/health", (req, res) => res.json({ ok: true, ts: Date.now() }));

// routes
app.use("/api/v1", userRouter);

// 404
app.use((req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.originalUrl}` });
});

const PORT = process.env.PORT || 5001;

(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    console.log("Mongo connected");
    app.listen(PORT, () =>
      console.log(`API listening on http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error("DB connect failed:", err.message);
    process.exit(1);
  }
})();
