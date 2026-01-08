const express = require('express');
const Application = require('../models/Application');
const multer = require('multer');
const router = express.Router();

// Resume upload setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, './uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + file.originalname),
});
const upload = multer({ storage });

// POST application
router.post('/', upload.single('resume'), async (req, res) => {
  try {
    const application = new Application({
      jobId: req.body.jobId,
      userId: req.body.userId,
      resume: req.file.path,
    });
    await application.save();
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
