// ===========================
// COURSE-DETAIL.JS
// ===========================

const params = new URLSearchParams(window.location.search);
const courseId = parseInt(params.get('id'));
const course = coursesData.find(c => c.id === courseId);

const detailContainer = document.getElementById('course-detail-container');
const lessonsSection = document.getElementById('lessons-section');
const quizSection = document.getElementById('quiz-section');

if (!course) {
  detailContainer.innerHTML = '<div class="empty-state"><i class="fas fa-exclamation-circle"></i><p>Course not found. <a href="courses.html">Go back</a></p></div>';
} else {
  const isEnrolled = !!getCourseProgress(courseId);
  const user = getUser();

  // --- Render course detail header ---
  detailContainer.innerHTML = `
    <div class="course-detail-header">
      <div class="course-detail-info">
        <span class="course-category">${course.category.replace('-', ' ')}</span>
        <h1>${course.title}</h1>
        <p>${course.description}</p>
        <div class="course-detail-meta">
          <span><i class="fas fa-user-tie"></i> ${course.instructor}</span>
          <span><i class="fas fa-clock"></i> ${course.duration}</span>
          <span><i class="fas fa-book"></i> ${course.lessons_list.length} lessons</span>
          <span><i class="fas fa-star" style="color:#f39c12"></i> ${course.rating} rating</span>
          <span><i class="fas fa-users"></i> ${course.students} students</span>
        </div>
      </div>
      <div class="course-enroll-card">
        <div style="font-size:5rem;text-align:center;padding:20px;background:linear-gradient(135deg,${course.color},${course.color}99);border-radius:12px;margin-bottom:20px;">${course.icon}</div>
        <div class="enroll-price">${course.price}</div>
        ${isEnrolled
          ? `<button class="btn btn-primary btn-full" onclick="startLearning()">
               <i class="fas fa-play"></i> Continue Learning
             </button>
             <button class="btn btn-outline btn-full" style="margin-top:10px" onclick="startQuiz()">
               <i class="fas fa-question-circle"></i> Take Quiz
             </button>`
          : `<button class="btn btn-primary btn-full" onclick="handleEnroll(${courseId})">
               <i class="fas fa-graduation-cap"></i> Enroll Now - Free
             </button>`
        }
        <ul style="margin-top:20px;text-align:left;color:#6c757d;font-size:0.85rem;line-height:2">
          <li><i class="fas fa-check" style="color:#2ecc71"></i> Full lifetime access</li>
          <li><i class="fas fa-check" style="color:#2ecc71"></i> ${course.lessons_list.length} video lessons</li>
          <li><i class="fas fa-check" style="color:#2ecc71"></i> Quiz & certificate</li>
          <li><i class="fas fa-check" style="color:#2ecc71"></i> Free of charge</li>
        </ul>
      </div>
    </div>

    ${isEnrolled ? `
    <div class="course-tabs">
      <button class="course-tab-btn active" onclick="showTab('lessons', this)">
        <i class="fas fa-video"></i> Lessons
      </button>
      <button class="course-tab-btn" onclick="showTab('quiz', this)">
        <i class="fas fa-question-circle"></i> Quiz
      </button>
    </div>
    ` : ''}
  `;

  // Show lessons & quiz sections if enrolled
  if (isEnrolled) {
    startLearning();
  }
}

function handleEnroll(id) {
  const user = getUser();
  if (!user) {
    showToast('Please login to enroll!', 'error');
    setTimeout(() => window.location.href = 'login.html', 1500);
    return;
  }
  enrollCourse(id);
  setTimeout(() => window.location.reload(), 1000);
}

function showTab(tab, btn) {
  document.querySelectorAll('.course-tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (tab === 'lessons') {
    lessonsSection.style.display = 'block';
    quizSection.style.display = 'none';
  } else {
    lessonsSection.style.display = 'none';
    quizSection.style.display = 'block';
    renderQuiz();
  }
}

function startLearning() {
  lessonsSection.style.display = 'block';
  quizSection.style.display = 'none';
  renderLessons();
}

function startQuiz() {
  lessonsSection.style.display = 'none';
  quizSection.style.display = 'block';
  renderQuiz();
}

// --- RENDER LESSONS ---
function renderLessons() {
  const listEl = document.getElementById('lessons-list');
  if (!listEl || !course) return;

  const progress = getCourseProgress(courseId);
  const completed = progress ? progress.completedLessons : [];

  listEl.innerHTML = course.lessons_list.map((lesson, i) => `
    <div class="lesson-item ${completed.includes(lesson.id) ? 'completed' : ''}"
         id="lesson-item-${lesson.id}"
         onclick="loadLesson(${lesson.id})">
      <div class="lesson-num">
        ${completed.includes(lesson.id)
          ? '<i class="fas fa-check"></i>'
          : (i + 1)}
      </div>
      <div class="lesson-info">
        <h4>${lesson.title}</h4>
        <p><i class="fas fa-clock"></i> ${lesson.duration}</p>
      </div>
    </div>
  `).join('');

  // Auto-load first lesson
  if (course.lessons_list.length > 0) {
    loadLesson(course.lessons_list[0].id);
  }
}

// --- LOAD LESSON CONTENT ---
function loadLesson(lessonId) {
  const lesson = course.lessons_list.find(l => l.id === lessonId);
  if (!lesson) return;

  // Mark active
  document.querySelectorAll('.lesson-item').forEach(el => el.classList.remove('active'));
  const activeItem = document.getElementById(`lesson-item-${lessonId}`);
  if (activeItem) activeItem.classList.add('active');

  const contentEl = document.getElementById('lesson-content');
  const progress = getCourseProgress(courseId);
  const completed = progress ? progress.completedLessons : [];
  const isDone = completed.includes(lessonId);

  contentEl.innerHTML = `
    <div class="lesson-view">
      <h2>${lesson.title}</h2>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;color:#6c757d;font-size:0.9rem;">
        <i class="fas fa-clock"></i> ${lesson.duration}
        ${isDone ? '<span style="color:#2ecc71;font-weight:600;"><i class="fas fa-check-circle"></i> Completed</span>' : ''}
      </div>
      <div class="lesson-text">${lesson.content.replace(/\n/g, '<br/>')}</div>
      <div class="lesson-actions">
        ${!isDone
          ? `<button class="btn btn-primary" onclick="markDone(${lessonId})">
               <i class="fas fa-check"></i> Mark as Complete
             </button>`
          : `<button class="btn btn-outline" disabled>
               <i class="fas fa-check-circle"></i> Completed
             </button>`
        }
        ${getNextLesson(lessonId)
          ? `<button class="btn btn-outline" onclick="loadLesson(${getNextLesson(lessonId)})">
               Next Lesson <i class="fas fa-arrow-right"></i>
             </button>`
          : `<button class="btn btn-primary" onclick="startQuiz()">
               Take Quiz <i class="fas fa-question-circle"></i>
             </button>`
        }
        ${checkCourseCompleted()
          ? `<a href="certificate.html?courseId=${courseId}" class="btn btn-primary" style="background:linear-gradient(135deg,#f39c12,#e67e22);">
               <i class="fas fa-certificate"></i> Get Certificate
             </a>` : ''
        }
      </div>
    </div>
  `;
}

function getNextLesson(lessonId) {
  const idx = course.lessons_list.findIndex(l => l.id === lessonId);
  if (idx < course.lessons_list.length - 1) {
    return course.lessons_list[idx + 1].id;
  }
  return null;
}

function checkCourseCompleted() {
  const progress = getCourseProgress(courseId);
  return progress && progress.progress === 100;
}

function markDone(lessonId) {
  completeLesson(courseId, lessonId);
  renderLessons();
  loadLesson(lessonId);
  showToast('Lesson completed! 🎉', 'success');
}

// --- RENDER QUIZ ---
let quizAnswers = {};
let quizSubmitted = false;

function renderQuiz() {
  const quizContent = document.getElementById('quiz-content');
  if (!quizContent || !course.quiz) return;

  quizAnswers = {};
  quizSubmitted = false;

  quizContent.innerHTML = `
    <form id="quiz-form">
      ${course.quiz.map((q, i) => `
        <div class="quiz-question">
          <h3>Q${i+1}. ${q.question}</h3>
          <div class="quiz-options" id="q-${i}">
            ${q.options.map((opt, j) => `
              <div class="quiz-option" id="opt-${i}-${j}" onclick="selectOption(${i}, ${j})">
                <span style="width:28px;height:28px;border-radius:50%;background:#eee;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.8rem;flex-shrink:0">${String.fromCharCode(65+j)}</span>
                ${opt}
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
      <button type="button" class="btn btn-primary" onclick="submitQuiz()">
        <i class="fas fa-paper-plane"></i> Submit Quiz
      </button>
    </form>
  `;
}

function selectOption(qIndex, optIndex) {
  if (quizSubmitted) return;
  document.querySelectorAll(`#q-${qIndex} .quiz-option`).forEach(el => el.classList.remove('selected'));
  document.getElementById(`opt-${qIndex}-${optIndex}`).classList.add('selected');
  quizAnswers[qIndex] = optIndex;
}

function submitQuiz() {
  if (quizSubmitted) return;

  if (Object.keys(quizAnswers).length < course.quiz.length) {
    showToast('Please answer all questions!', 'error');
    return;
  }

  quizSubmitted = true;
  let score = 0;

  course.quiz.forEach((q, i) => {
    const selected = quizAnswers[i];
    const correct = q.answer;
    const opts = document.querySelectorAll(`#q-${i} .quiz-option`);

    opts[correct].classList.add('correct');
    if (selected !== correct) {
      opts[selected].classList.add('wrong');
    } else {
      score++;
    }
  });

  const percentage = Math.round((score / course.quiz.length) * 100);
  saveQuizResult(courseId, score, course.quiz.length);

  const quizContent = document.getElementById('quiz-content');
  const resultDiv = document.createElement('div');
  resultDiv.className = 'quiz-result';
  resultDiv.style.marginTop = '30px';
  resultDiv.innerHTML = `
    <h2>Quiz Completed! 🎉</h2>
    <div class="score-circle">
      <span>${percentage}%</span>
      <span>Score</span>
    </div>
    <p>You got <strong>${score} out of ${course.quiz.length}</strong> questions correct.</p>
    <p style="margin-top:10px;color:${percentage >= 70 ? '#2ecc71' : '#e74c3c'};">
      ${percentage >= 70 ? '✅ Congratulations! You passed!' : '❌ Keep practicing! Try again.'}
    </p>
    <button class="btn btn-primary" style="margin-top:20px" onclick="renderQuiz()">
      <i class="fas fa-redo"></i> Retake Quiz
    </button>
    <a href="dashboard.html" class="btn btn-outline" style="margin-top:20px">
      <i class="fas fa-th-large"></i> View Dashboard
    </a>
    <a href="certificate.html?courseId=${courseId}" class="btn btn-primary" style="margin-top:20px;background:linear-gradient(135deg,#f39c12,#e67e22);">
      <i class="fas fa-certificate"></i> Get Certificate
    </a>
  `;
  quizContent.appendChild(resultDiv);
  document.getElementById('quiz-form').style.pointerEvents = 'none';

  showToast(`Quiz done! Score: ${percentage}%`, percentage >= 70 ? 'success' : 'error');
}
