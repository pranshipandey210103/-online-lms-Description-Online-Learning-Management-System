// ===========================
// COURSES.JS - Courses page
// ===========================

let currentCategory = 'all';
let searchQuery = '';

function renderCourses() {
  const container = document.getElementById('all-courses');
  if (!container) return;

  let filtered = coursesData;

  if (currentCategory !== 'all') {
    filtered = filtered.filter(c => c.category === currentCategory);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q)
    );
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <i class="fas fa-search"></i>
        <p>No courses found. Try a different search or category.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(c => buildCourseCard(c)).join('');
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    currentCategory = this.dataset.category;
    renderCourses();
  });
});

// Search
const searchInput = document.getElementById('search-input');
if (searchInput) {
  searchInput.addEventListener('input', function() {
    searchQuery = this.value.trim();
    renderCourses();
  });
}

// Initial render
renderCourses();
