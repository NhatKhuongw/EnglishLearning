
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const aiRoutes = require("./routes/aiRoutes");
const authRoutes = require("./routes/authRoutes");
app.use("/api", aiRoutes);
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/vocabulary", require("./routes/vocabularyRoutes"));
app.use("/api/users", authRoutes);

app.get("/", (req, res) => {
  res.send("English Learning App API is running 🚀");
});

module.exports = app;
