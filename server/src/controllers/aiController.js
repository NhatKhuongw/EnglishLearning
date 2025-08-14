const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();
const Translation = require("../models/TranslationModel");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Hàm tiện ích để gọi model Gemini
const getModel = () => genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// POST /translate
exports.translateText = async (req, res) => {
  try {
    const { text, targetLang } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Vui lòng nhập văn bản cần dịch." });
    }

    const lang = targetLang || "Vietnamese";
    const prompt = `Translate the following text into ${lang}: "${text}"`;

    const result = await getModel().generateContent(prompt);
    const translation = result?.response?.text?.() || "Không có kết quả dịch.";

    res.json({ translation });
  } catch (err) {
    console.error("Error translating text:", err);
    res.status(500).json({ error: err.message });
  }
};

// GET /ai-challenge
exports.generateChallenge = async (req, res) => {
  try {
    const { topic, level } = req.query; // lấy từ query string
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
    Write a short paragraph in English (about 3-5 sentences) for a translation challenge.
    Topic: ${topic || "any topic"}.
    Difficulty level: ${level || "medium"}.
    `;

    const result = await model.generateContent(prompt);
    const paragraph = result.response.text();

    res.json({ paragraph, topic, level });
  } catch (err) {
    console.error("Error generating AI challenge:", err);
    res.status(500).json({ error: err.message });
  }
};

// POST /ai-challenge/score
exports.scoreTranslation = async (req, res) => {
  try {
    const { englishText, userTranslation, topic, level } = req.body;
    const userId = req.user.id; // lấy từ JWT middleware

    if (!englishText || !userTranslation) {
      return res.status(400).json({ error: "Thiếu thông tin bắt buộc." });
    }

    const prompt = `
    Here is an English paragraph: "${englishText}"
    Here is the user's Vietnamese translation: "${userTranslation}"
    Score the translation from 0 to 10 and give a short feedback in Vietnamese.
    `;

    const result = await getModel().generateContent(prompt);
    const feedbackText = result.response.text();

    const match = feedbackText.match(/(\d+(\.\d+)?)/);
    const score = match ? parseFloat(match[1]) : null;

    const newTranslation = new Translation({
      userId, // lưu userId từ token
      englishText,
      userTranslation,
      score,
      feedback: feedbackText,
      topic,
      level
    });

    await newTranslation.save();
    res.json({ score, feedback: feedbackText });
  } catch (err) {
    console.error("Error scoring translation:", err);
    res.status(500).json({ error: err.message });
  }
};
