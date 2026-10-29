// ===========================
// DASHBOARD.JS
// ===========================

const user = getUser();

// Redirect if not logged in
if (!user) {
  window.location.href = 'login.html';
}

// --- Fill user info ---
const userNameEl = document.getElementById('user-name');
const userEmailEl = document.getElementById('user-email');
const welcomeNameEl = document.getElementById('welcome-name');

if (userNameEl) userNameEl.textContent = user.name;
if (userEmailEl) userEmailEl.textContent = user.email;
if (welcomeNameEl) welcomeNameEl.textContent = user.name.split(' ')[0];

// --- Profile form ---
const profileNameEl = document.getElementById('profile-name');
const profileEmailEl = document.getElementById('profile-email');
if (profileNameEl) profileNameEl.value = user.name;
if (profileEmailEl) profileEmailEl.value = user.email;

const profileForm = document.getElementById('profile-form');
if (profileForm) {
  profileForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const newName = document.getElementById('profile-name').value.trim();
    if (!newName) return;
    const updated = { ...user, name: newName };
    saveUser(updated);
    if (userNameEl) userNameEl.textContent = newName;
    if (welcomeNameEl) welcomeNameEl.textContent = newName.split(' ')[0];
    showToast('Profile updated!', 'success');
  });
}

// --- Logout ---
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', function(e) {
    e.preventDefault();
    logout();
  });
}

// --- Sidebar navigation tabs ---
document.querySelectorAll('.sidebar-link[data-tab]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const tab = this.dataset.tab;

    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
    this.classList.add('active');

    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.getElementById(`tab-${tab}`)?.classList.add('active');

    if (tab === 'my-courses') renderMyCourses();
    if (tab === 'progress') renderProgress();
    if (tab === 'quizzes') renderQuizResults();
  });
});

// --- OVERVIEW ---
function loadOverview() {
  const enrolled = getEnrolledCourses();
  const completed = enrolled.filter(e => e.progress === 100).length;
  const quizResults = getQuizResults();
  const avgScore = quizResults.length
    ? Math.round(quizResults.reduce((acc, r) => acc + r.percentage, 0) / quizResults.length)
    : 0;

  document.getElementById('enrolled-count').textContent = enrolled.length;
  document.getElementById('completed-count').textContent = completed;
  document.getElementById('quiz-score').textContent = `${avgScore}%`;
  document.getElementById('streak-count').textContent = enrolled.length > 0 ? '🔥 ' + enrolled.length : 0;

  // Continue learning
  const continueEl = document.getElementById('continue-courses');
  if (enrolled.length === 0) {
    continueEl.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-book-open"></i>
        <p>No courses enrolled yet. <a href="courses.html">Browse courses</a></p>
      </div>`;
  } else {
    const recentCourses = enrolled.slice(-3).map(e => {
      const c = coursesData.find(cd => cd.id === e.courseId);
      return c ? buildCourseCard(c) : '';
    }).join('');
    continueEl.innerHTML = recentCourses;
  }
}

// --- MY COURSES ---
function renderMyCourses() {
  const enrolled = getEnrolledCourses();
  const grid = document.getElementById('my-courses-grid');

  if (!grid) return;

  if (enrolled.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-book-open"></i>
        <p>No courses yet. <a href="courses.html">Explore courses</a></p>
      </div>`;
    return;
  }

  grid.innerHTML = enrolled.map(e => {
    const c = coursesData.find(cd => cd.id === e.courseId);
    return c ? buildCourseCard(c) : '';
  }).join('');
}

// --- PROGRESS ---
function renderProgress() {
  const enrolled = getEnrolledCourses();
  const container = document.getElementById('progress-list');
  if (!container) return;

  if (enrolled.length === 0) {
    container.innerHTML = `<div class="empty-state"><i class="fas fa-chart-bar"></i><p>No progress yet. <a href="courses.html">Start learning</a></p></div>`;
    return;
  }

  container.innerHTML = enrolled.map(e => {
    const c = coursesData.find(cd => cd.id === e.courseId);
    if (!c) return '';
    const isCompleted = e.progress === 100;
    return `
      <div class="progress-item">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <h3>${c.icon} ${c.title}</h3>
          ${isCompleted ? `
            <a href="certificate.html?courseId=${c.id}" class="btn btn-primary" style="font-size:0.85rem;padding:8px 16px;">
              <i class="fas fa-certificate"></i> Get Certificate
            </a>` : ''}
        </div>
        <div class="progress-bar" style="margin-top:10px;">
          <div class="progress-bar-fill" style="width:${e.progress}%"></div>
        </div>
        <div class="progress-info">
          <span>${e.completedLessons.length} / ${c.lessons_list.length} lessons done</span>
          <span style="color:${isCompleted ? '#2ecc71' : '#6c757d'};font-weight:${isCompleted ? '700' : '400'}">
            ${isCompleted ? '✅ Completed!' : e.progress + '% complete'}
          </span>
        </div>
      </div>
    `;
  }).join('');
}

// --- QUIZ RESULTS ---
function renderQuizResults() {
  const results = getQuizResults();
  const container = document.getElementById('quiz-results-list');
  if (!container) return;

  if (results.length === 0) {
    container.innerHTML = `<div class="empty-state"><i class="fas fa-question-circle"></i><p>No quiz results yet. <a href="courses.html">Take a quiz</a></p></div>`;
    return;
  }

  container.innerHTML = results.map(r => {
    const c = coursesData.find(cd => cd.id === r.courseId);
    if (!c) return '';
    const badgeClass = r.percentage >= 70 ? 'high' : 'low';
    return `
      <div class="quiz-result-item">
        <div>
          <h3>${c.icon} ${c.title}</h3>
          <p>${r.score} / ${r.total} correct &nbsp;•&nbsp; ${new Date(r.date).toLocaleDateString()}</p>
        </div>
        <div class="score-badge ${badgeClass}">${r.percentage}%</div>
      </div>
    `;
  }).join('');
}

// Init
loadOverview();
