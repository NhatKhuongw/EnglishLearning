const mongoose = require("mongoose");

const translationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  englishText: { type: String, required: true },
  userTranslation: { type: String, required: true },
  score: { type: Number, required: true },
  feedback: { type: String },
  topic: { type: String }, // chủ đề
  level: { type: String, enum: ["easy", "medium", "hard"] }, // độ khó
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Translation", translationSchema);
