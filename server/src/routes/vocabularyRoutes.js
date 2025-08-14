const express = require("express");
const router = express.Router();
const { getAllVocabulary, addVocabulary } = require("../controllers/vocabularyController");
const upload = require("../middlewares/upload");

router.get("/", getAllVocabulary);
router.post("/add", upload.single("image"), addVocabulary);

module.exports = router;
