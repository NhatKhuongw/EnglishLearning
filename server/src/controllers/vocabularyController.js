const cloudinary = require("../config/cloudinary");
const Vocabulary = require("../models/VocabularyModel");

exports.addVocabulary = async (req, res) => {
  try {
    let imageUrl = "";

    if (req.file) {
  const result = await cloudinary.uploader.upload(req.file.path, {
    folder: "vocabulary",
  });
  imageUrl = result.secure_url; // đây mới là link ảnh hiển thị được
}

    const vocab = new Vocabulary({
      word: req.body.word,
      meaning: req.body.meaning,
      image: imageUrl
    });

    await vocab.save();
    res.json({ message: "Vocabulary added", vocab });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllVocabulary = async (req, res) => {
  try {
    const words = await Vocabulary.find();
    res.json(words);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
