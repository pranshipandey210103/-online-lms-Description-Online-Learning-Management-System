// ===========================
// APP.JS - Common utilities & data
// ===========================

// Local development ke liye: 'http://localhost:5000/api'
// Live server ke liye: apna Render URL yahan daalo
const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:5000/api'
  : 'https://lms-backend.onrender.com/api'; // ← Render URL yahan update karo

// --- Sample Course Data (jab tak backend ready na ho) ---
const coursesData = [
  {
    id: 1,
    title: 'Complete Web Development Bootcamp',
    description: 'Learn HTML, CSS, JavaScript, Node.js and MongoDB from scratch. Build real-world projects.',
    category: 'programming',
    instructor: 'Ali Hassan',
    duration: '40 hours',
    lessons: 12,
    rating: 4.8,
    students: 1200,
    price: 'Free',
    color: '#667eea',
    icon: '💻',
    lessons_list: [
      { id: 1, title: 'Introduction to HTML', duration: '45 min', content: 'HTML (HyperText Markup Language) is the foundation of every website. It provides the basic structure using elements like headings, paragraphs, links, images, and more.\n\nIn this lesson, you will learn:\n- What is HTML and how it works\n- Basic HTML structure (DOCTYPE, html, head, body)\n- Common tags: h1-h6, p, a, img, div, span\n- How browsers render HTML\n\nHTML is not a programming language — it is a markup language that tells the browser how to display content. Every web page you visit uses HTML as its base structure.' },
      { id: 2, title: 'CSS Styling & Layouts', duration: '50 min', content: 'CSS (Cascading Style Sheets) makes your HTML look beautiful. It controls colors, fonts, spacing, and layout.\n\nTopics covered:\n- Selectors: class, id, element\n- Box model: margin, padding, border\n- Flexbox and Grid layouts\n- Responsive design with media queries\n- CSS variables and animations\n\nWith CSS, you can transform a plain HTML page into a professional-looking website.' },
      { id: 3, title: 'JavaScript Fundamentals', duration: '60 min', content: 'JavaScript adds interactivity and logic to your web pages.\n\nWhat you will learn:\n- Variables: var, let, const\n- Data types and operators\n- Functions and arrow functions\n- DOM manipulation\n- Events (click, submit, keypress)\n- Fetch API for backend communication\n\nJavaScript is the only programming language that runs natively in the browser.' },
      { id: 4, title: 'Node.js & Express Backend', duration: '55 min', content: 'Node.js lets you run JavaScript on the server.\n\nTopics:\n- Setting up Node.js\n- npm (Node Package Manager)\n- Building REST APIs with Express.js\n- Routes, middleware, and controllers\n- Handling requests and responses\n\nExpress.js is a minimal and flexible Node.js framework that makes building APIs simple and fast.' },
    ],
    quiz: [
      { question: 'What does HTML stand for?', options: ['HyperText Markup Language', 'High Tech Modern Language', 'HyperText Modern Links', 'Home Tool Markup Language'], answer: 0 },
      { question: 'Which CSS property controls text color?', options: ['font-color', 'text-color', 'color', 'background-color'], answer: 2 },
      { question: 'What is the correct way to declare a variable in modern JS?', options: ['var x = 5', 'let x = 5', 'const x = 5', 'Both let and const'], answer: 3 },
      { question: 'What is Node.js?', options: ['A CSS framework', 'A JavaScript runtime', 'A database', 'A browser'], answer: 1 },
    ]
  },
  {
    id: 2,
    title: 'Python for Data Science',
    description: 'Master Python programming and data analysis with NumPy, Pandas, and Matplotlib.',
    category: 'data-science',
    instructor: 'Sara Khan',
    duration: '35 hours',
    lessons: 10,
    rating: 4.7,
    students: 980,
    price: 'Free',
    color: '#f39c12',
    icon: '🐍',
    lessons_list: [
      { id: 1, title: 'Python Basics', duration: '40 min', content: 'Python is a simple, readable, and powerful programming language.\n\nIn this lesson:\n- Variables and data types\n- Lists, tuples, dictionaries\n- Loops and conditions\n- Functions and modules\n\nPython syntax is clean and beginner-friendly, making it the most popular language for data science.' },
      { id: 2, title: 'NumPy for Numerical Computing', duration: '45 min', content: 'NumPy is the fundamental package for numerical computation in Python.\n\nTopics:\n- Arrays and matrix operations\n- Mathematical functions\n- Array slicing and indexing\n- Broadcasting\n\nNumPy arrays are faster than Python lists for large data operations.' },
      { id: 3, title: 'Pandas for Data Analysis', duration: '50 min', content: 'Pandas provides data structures and analysis tools for Python.\n\nWhat you will learn:\n- DataFrames and Series\n- Reading CSV, Excel files\n- Data cleaning and filtering\n- GroupBy and aggregation\n- Merging datasets\n\nPandas is essential for any data science workflow.' },
    ],
    quiz: [
      { question: 'Which library is used for data manipulation in Python?', options: ['NumPy', 'Pandas', 'Matplotlib', 'SciKit'], answer: 1 },
      { question: 'What is a Pandas DataFrame?', options: ['A 1D array', 'A 2D table structure', 'A 3D matrix', 'A Python list'], answer: 1 },
      { question: 'Which function reads a CSV file in Pandas?', options: ['pd.open_csv()', 'pd.read_csv()', 'pd.load_csv()', 'pd.import_csv()'], answer: 1 },
    ]
  },
  {
    id: 3,
    title: 'UI/UX Design Fundamentals',
    description: 'Learn the principles of great design. Create beautiful user interfaces and experiences.',
    category: 'design',
    instructor: 'Zainab Ahmed',
    duration: '25 hours',
    lessons: 8,
    rating: 4.9,
    students: 750,
    price: 'Free',
    color: '#ff6584',
    icon: '🎨',
    lessons_list: [
      { id: 1, title: 'Design Principles', duration: '35 min', content: 'Good design is not just about looks — it is about making products usable and enjoyable.\n\nCore principles:\n- Balance and alignment\n- Contrast and hierarchy\n- Proximity and spacing\n- Consistency\n- Simplicity\n\nThese principles apply to both print and digital design.' },
      { id: 2, title: 'Color Theory', duration: '30 min', content: 'Color is one of the most powerful tools in design.\n\nTopics:\n- Color wheel and relationships\n- Primary, secondary, tertiary colors\n- Warm vs cool colors\n- Color psychology\n- Creating harmonious palettes\n\nThe right color palette can make or break a design.' },
    ],
    quiz: [
      { question: 'What does UX stand for?', options: ['User Experience', 'User Expertise', 'Universal Exchange', 'UI Extension'], answer: 0 },
      { question: 'Which principle groups related elements together?', options: ['Contrast', 'Proximity', 'Alignment', 'Repetition'], answer: 1 },
    ]
  },
  {
    id: 4,
    title: 'Digital Marketing Mastery',
    description: 'Learn SEO, social media marketing, email campaigns, and analytics to grow any business online.',
    category: 'business',
    instructor: 'Omar Farooq',
    duration: '20 hours',
    lessons: 9,
    rating: 4.6,
    students: 650,
    price: 'Free',
    color: '#2ecc71',
    icon: '📈',
    lessons_list: [
      { id: 1, title: 'Introduction to Digital Marketing', duration: '30 min', content: 'Digital marketing covers all marketing efforts that use the internet or electronic devices.\n\nChannels:\n- Search engines (SEO, SEM)\n- Social media\n- Email marketing\n- Content marketing\n- Paid advertising\n\nDigital marketing is measurable, targeted, and cost-effective.' },
      { id: 2, title: 'SEO Basics', duration: '40 min', content: 'SEO (Search Engine Optimization) helps your website rank higher on Google.\n\nKey areas:\n- On-page SEO: titles, meta tags, keywords\n- Off-page SEO: backlinks, authority\n- Technical SEO: speed, mobile-friendliness\n- Keyword research\n\nGood SEO drives free, organic traffic to your site.' },
    ],
    quiz: [
      { question: 'What does SEO stand for?', options: ['Search Engine Operation', 'Search Engine Optimization', 'Social Engine Outreach', 'Site Enhancement Option'], answer: 1 },
      { question: 'Which is an organic way to get website traffic?', options: ['Paid ads', 'SEO', 'Sponsored posts', 'Email blasts'], answer: 1 },
    ]
  },
  {
    id: 5,
    title: 'React.js Complete Guide',
    description: 'Build modern, interactive web apps with React. Learn hooks, state management, and routing.',
    category: 'programming',
    instructor: 'Hamza Malik',
    duration: '45 hours',
    lessons: 15,
    rating: 4.9,
    students: 1500,
    price: 'Free',
    color: '#00bcd4',
    icon: '⚛️',
    lessons_list: [
      { id: 1, title: 'React Introduction', duration: '35 min', content: 'React is a JavaScript library for building user interfaces, developed by Facebook.\n\nCore concepts:\n- Components (functional and class)\n- JSX syntax\n- Virtual DOM\n- One-way data binding\n\nReact makes it easy to build complex UIs from small, isolated pieces of code called components.' },
      { id: 2, title: 'React Hooks', duration: '50 min', content: 'Hooks let you use state and other React features in functional components.\n\nMain hooks:\n- useState: manage local state\n- useEffect: side effects, API calls\n- useContext: global state\n- useRef: DOM references\n- useMemo, useCallback: performance\n\nHooks were introduced in React 16.8 and replaced class components for most use cases.' },
    ],
    quiz: [
      { question: 'What is React?', options: ['A backend framework', 'A JavaScript library for UI', 'A CSS framework', 'A database'], answer: 1 },
      { question: 'Which hook manages local state in React?', options: ['useEffect', 'useContext', 'useState', 'useRef'], answer: 2 },
    ]
  },
  {
    id: 6,
    title: 'Machine Learning Basics',
    description: 'Understand the core concepts of machine learning — algorithms, models, training, and predictions.',
    category: 'data-science',
    instructor: 'Ayesha Siddiqui',
    duration: '50 hours',
    lessons: 14,
    rating: 4.8,
    students: 870,
    price: 'Free',
    color: '#9c27b0',
    icon: '🤖',
    lessons_list: [
      { id: 1, title: 'What is Machine Learning?', duration: '40 min', content: 'Machine Learning is a subset of Artificial Intelligence that allows computers to learn from data without being explicitly programmed.\n\nTypes:\n- Supervised Learning: labeled data\n- Unsupervised Learning: unlabeled data\n- Reinforcement Learning: rewards system\n\nML powers recommendation systems, fraud detection, image recognition, and much more.' },
      { id: 2, title: 'Linear Regression', duration: '55 min', content: 'Linear Regression is the simplest ML algorithm, used to predict a continuous value.\n\nFormula: y = mx + b\n- y: predicted value\n- m: slope (weight)\n- x: input feature\n- b: intercept (bias)\n\nIt is used for price prediction, sales forecasting, and trend analysis.' },
    ],
    quiz: [
      { question: 'What is supervised learning?', options: ['Learning without data', 'Learning from labeled data', 'Learning from rewards', 'Learning from images'], answer: 1 },
      { question: 'Which algorithm is used for predicting continuous values?', options: ['Classification', 'Clustering', 'Linear Regression', 'Decision Tree'], answer: 2 },
    ]
  }
];

// --- Utility Functions ---

// Toast notification
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOut 0.4s ease forwards';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// Get logged-in user from localStorage
function getUser() {
  const user = localStorage.getItem('lms_user');
  return user ? JSON.parse(user) : null;
}

// Save user to localStorage
function saveUser(user) {
  localStorage.setItem('lms_user', JSON.stringify(user));
}

// Logout
function logout() {
  localStorage.removeItem('lms_user');
  localStorage.removeItem('lms_token');
  window.location.href = 'login.html';
}

// Get enrolled courses
function getEnrolledCourses() {
  const user = getUser();
  if (!user) return [];
  const key = `enrolled_${user.email}`;
  return JSON.parse(localStorage.getItem(key) || '[]');
}

// Enroll in a course
function enrollCourse(courseId) {
  const user = getUser();
  if (!user) {
    window.location.href = 'login.html';
    return;
  }
  const key = `enrolled_${user.email}`;
  const enrolled = getEnrolledCourses();
  if (!enrolled.find(e => e.courseId === courseId)) {
    enrolled.push({ courseId, enrolledAt: new Date().toISOString(), progress: 0, completedLessons: [] });
    localStorage.setItem(key, JSON.stringify(enrolled));
    showToast('Successfully enrolled in course!', 'success');
  } else {
    showToast('Already enrolled!', 'error');
  }
}

// Get course progress
function getCourseProgress(courseId) {
  const enrolled = getEnrolledCourses();
  return enrolled.find(e => e.courseId === courseId) || null;
}

// Save lesson progress
function completeLesson(courseId, lessonId) {
  const user = getUser();
  if (!user) return;
  const key = `enrolled_${user.email}`;
  const enrolled = getEnrolledCourses();
  const course = enrolled.find(e => e.courseId === courseId);
  if (course && !course.completedLessons.includes(lessonId)) {
    course.completedLessons.push(lessonId);
    const totalLessons = coursesData.find(c => c.id === courseId)?.lessons_list.length || 1;
    course.progress = Math.round((course.completedLessons.length / totalLessons) * 100);
    localStorage.setItem(key, JSON.stringify(enrolled));
  }
}

// Save quiz result
function saveQuizResult(courseId, score, total) {
  const user = getUser();
  if (!user) return;
  const key = `quiz_results_${user.email}`;
  const results = JSON.parse(localStorage.getItem(key) || '[]');
  const existing = results.findIndex(r => r.courseId === courseId);
  const result = { courseId, score, total, percentage: Math.round((score/total)*100), date: new Date().toISOString() };
  if (existing > -1) results[existing] = result;
  else results.push(result);
  localStorage.setItem(key, JSON.stringify(results));
}

// Get quiz results
function getQuizResults() {
  const user = getUser();
  if (!user) return [];
  return JSON.parse(localStorage.getItem(`quiz_results_${user.email}`) || '[]');
}

// Build course card HTML
function buildCourseCard(course, enrolled = false) {
  const progress = getCourseProgress(course.id);
  const isEnrolled = !!progress;

  return `
    <div class="course-card" onclick="window.location.href='course-detail.html?id=${course.id}'">
      <div class="course-thumbnail-placeholder" style="background: linear-gradient(135deg, ${course.color}, ${course.color}99);">
        <span style="font-size:3rem;">${course.icon}</span>
      </div>
      <div class="course-body">
        <span class="course-category">${course.category.replace('-', ' ')}</span>
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <div class="course-meta">
          <span><i class="fas fa-user-tie"></i> ${course.instructor}</span>
          <span><i class="fas fa-clock"></i> ${course.duration}</span>
          <span><i class="fas fa-book"></i> ${course.lessons_list.length} lessons</span>
        </div>
        ${isEnrolled ? `
          <div class="progress-bar-container">
            <p>${progress.progress}% complete</p>
            <div class="progress-bar">
              <div class="progress-bar-fill" style="width:${progress.progress}%"></div>
            </div>
          </div>
        ` : ''}
        <div class="course-footer">
          <span class="course-price free">${course.price}</span>
          <div class="rating">
            <i class="fas fa-star"></i>
            <span>${course.rating} (${course.students})</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- Home page: load courses ---
const homeCoursesEl = document.getElementById('home-courses');
if (homeCoursesEl) {
  homeCoursesEl.innerHTML = coursesData.slice(0, 3).map(c => buildCourseCard(c)).join('');
}

// Navbar user state
const navUserArea = document.getElementById('nav-user-area');
if (navUserArea) {
  const user = getUser();
  if (user) {
    navUserArea.innerHTML = `
      <span style="font-weight:600; color:var(--dark)"><i class="fas fa-user-circle" style="color:var(--primary)"></i> ${user.name}</span>
      <button class="btn btn-outline" onclick="logout()">Logout</button>
    `;
  } else {
    navUserArea.innerHTML = `
      <a href="login.html" class="btn btn-outline">Login</a>
      <a href="register.html" class="btn btn-primary">Sign Up</a>
    `;
  }
}

// Toggle password visibility
function togglePassword(id) {
  const input = document.getElementById(id);
  const icon = input.nextElementSibling.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye';
  }
}
