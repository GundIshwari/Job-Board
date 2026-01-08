const express = require('express');
const Job = require('../models/Job');
const router = express.Router();

// GET jobs (with search)
router.get('/', async (req, res) => {
  const { search, location } = req.query;
  const query = {};
  
  if (search) query.title = { $regex: search, $options: 'i' };
  if (location) query.location = { $regex: location, $options: 'i' };
  
  try {
    const jobs = await Job.find(query);
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST job (employer only)
router.post('/', async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
