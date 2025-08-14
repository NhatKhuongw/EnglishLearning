const express = require("express");
const router = express.Router();
const {
  translateText,
  generateChallenge,
  scoreTranslation
} = require("../controllers/aiController");
const { authMiddleware, adminMiddleware } = require("../middlewares/auth");

router.post("/translate", translateText);
router.get("/ai-challenge", generateChallenge);
router.post("/ai-challenge/score",authMiddleware ,scoreTranslation);

module.exports = router;
