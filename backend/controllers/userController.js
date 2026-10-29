// ===========================
// USER CONTROLLER
// ===========================

const User = require('../models/User');

// @route  GET /api/users/profile
const getProfile = async (req, res) => {
  res.json(req.user);
};

// @route  PUT /api/users/profile
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.name = req.body.name || user.name;
    if (req.body.password) {
      if (req.body.password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
      }
      user.password = req.body.password;
    }

    const updated = await user.save();
    res.json({ _id: updated._id, name: updated.name, email: updated.email });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route  POST /api/users/enroll/:courseId
const enrollCourse = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const courseId = parseInt(req.params.courseId);

    const alreadyEnrolled = user.enrolledCourses.find(e => e.courseId === courseId);
    if (alreadyEnrolled) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    user.enrolledCourses.push({ courseId });
    await user.save();
    res.json({ message: 'Enrolled successfully', enrolledCourses: user.enrolledCourses });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route  PUT /api/users/progress/:courseId
const updateProgress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const courseId = parseInt(req.params.courseId);
    const { lessonId, totalLessons } = req.body;

    const enrollment = user.enrolledCourses.find(e => e.courseId === courseId);
    if (!enrollment) {
      return res.status(404).json({ message: 'Not enrolled in this course' });
    }

    if (!enrollment.completedLessons.includes(lessonId)) {
      enrollment.completedLessons.push(lessonId);
      enrollment.progress = Math.round((enrollment.completedLessons.length / totalLessons) * 100);
    }

    await user.save();
    res.json({ message: 'Progress updated', progress: enrollment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route  POST /api/users/quiz/:courseId
const saveQuizResult = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const courseId = parseInt(req.params.courseId);
    const { score, total } = req.body;

    const percentage = Math.round((score / total) * 100);
    const existing = user.quizResults.findIndex(r => r.courseId === courseId);

    const result = { courseId, score, total, percentage, date: new Date() };
    if (existing > -1) user.quizResults[existing] = result;
    else user.quizResults.push(result);

    await user.save();
    res.json({ message: 'Quiz result saved', result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route  GET /api/users/enrolled
const getEnrolled = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json(user.enrolledCourses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProfile, updateProfile, enrollCourse, updateProgress, saveQuizResult, getEnrolled };
