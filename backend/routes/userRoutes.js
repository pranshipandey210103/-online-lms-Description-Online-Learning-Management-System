const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getProfile, updateProfile,
  enrollCourse, updateProgress,
  saveQuizResult, getEnrolled
} = require('../controllers/userController');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/enrolled', protect, getEnrolled);
router.post('/enroll/:courseId', protect, enrollCourse);
router.put('/progress/:courseId', protect, updateProgress);
router.post('/quiz/:courseId', protect, saveQuizResult);

module.exports = router;
