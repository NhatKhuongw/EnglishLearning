// models/Vocabulary.js
const mongoose = require("mongoose");

const vocabularySchema = new mongoose.Schema({
  word: String,
  meaning: String,
  image: String
});

module.exports = mongoose.model("Vocabulary", vocabularySchema);
