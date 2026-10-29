// ===========================
// CERTIFICATE.JS
// ===========================

const params = new URLSearchParams(window.location.search);
const courseId = parseInt(params.get('courseId'));

const user = getUser();
if (!user) {
  window.location.href = 'login.html';
}

// Find course
const course = coursesData.find(c => c.id === courseId);

if (!course) {
  document.getElementById('certificate').innerHTML = `
    <div class="empty-state">
      <i class="fas fa-exclamation-circle"></i>
      <p>Certificate not found. <a href="dashboard.html">Go to Dashboard</a></p>
    </div>`;
} else {
  // Fill certificate data
  document.getElementById('cert-student-name').textContent = user.name;
  document.getElementById('cert-course-name').textContent = course.title;

  // Date
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
  document.getElementById('cert-date').textContent = dateStr;

  // Quiz score
  const results = getQuizResults();
  const result = results.find(r => r.courseId === courseId);
  if (result) {
    document.getElementById('cert-score').innerHTML = `
      <i class="fas fa-star"></i> Quiz Score: ${result.percentage}%
    `;
  }

  // Page title
  document.title = `Certificate - ${course.title} - LearnHub`;
}

// Download as PDF (using print)
function downloadCertificate() {
  showToast('Opening download... Use Ctrl+P or the print dialog to save as PDF!', 'success');
  setTimeout(() => window.print(), 1000);
}

// Print
function printCertificate() {
  window.print();
}
