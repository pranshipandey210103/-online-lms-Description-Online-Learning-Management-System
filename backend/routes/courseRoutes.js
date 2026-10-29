const express = require('express');
const router = express.Router();

// Course data (same as frontend, served from backend)
const courses = require('../data/courses');

// GET all courses
router.get('/', (req, res) => {
  const { category, search } = req.query;
  let result = courses;

  if (category && category !== 'all') {
    result = result.filter(c => c.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
    );
  }

  res.json(result);
});

// GET single course by ID
router.get('/:id', (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json(course);
});

module.exports = router;
