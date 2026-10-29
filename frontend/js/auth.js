// ===========================
// AUTH.JS - Login & Register
// ===========================

const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

// --- REGISTER ---
if (registerForm) {
  registerForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirm-password').value;

    const errorEl = document.getElementById('error-msg');
    const successEl = document.getElementById('success-msg');

    errorEl.style.display = 'none';
    successEl.style.display = 'none';

    // Validation
    if (!name || !email || !password || !confirm) {
      errorEl.textContent = 'Please fill all fields.';
      errorEl.style.display = 'block';
      return;
    }

    if (password.length < 6) {
      errorEl.textContent = 'Password must be at least 6 characters.';
      errorEl.style.display = 'block';
      return;
    }

    if (password !== confirm) {
      errorEl.textContent = 'Passwords do not match.';
      errorEl.style.display = 'block';
      return;
    }

    // Check if user already exists (localStorage)
    const existingUsers = JSON.parse(localStorage.getItem('lms_users') || '[]');
    if (existingUsers.find(u => u.email === email)) {
      errorEl.textContent = 'Email already registered. Please login.';
      errorEl.style.display = 'block';
      return;
    }

    // Try backend API first
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();

      if (res.ok) {
        saveUser({ name: data.name, email: data.email, id: data._id });
        localStorage.setItem('lms_token', data.token);
        successEl.textContent = 'Account created! Redirecting...';
        successEl.style.display = 'block';
        setTimeout(() => window.location.href = 'dashboard.html', 1500);
        return;
      }
    } catch (err) {
      // Backend not available — use localStorage fallback
    }

    // Fallback: Save to localStorage
    const newUser = { id: Date.now(), name, email, password };
    existingUsers.push(newUser);
    localStorage.setItem('lms_users', JSON.stringify(existingUsers));
    saveUser({ name, email, id: newUser.id });

    successEl.textContent = 'Account created successfully! Redirecting...';
    successEl.style.display = 'block';
    setTimeout(() => window.location.href = 'dashboard.html', 1500);
  });
}

// --- LOGIN ---
if (loginForm) {
  loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const errorEl = document.getElementById('error-msg');
    const successEl = document.getElementById('success-msg');

    errorEl.style.display = 'none';
    successEl.style.display = 'none';

    if (!email || !password) {
      errorEl.textContent = 'Please enter email and password.';
      errorEl.style.display = 'block';
      return;
    }

    // Try backend first
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (res.ok) {
        saveUser({ name: data.name, email: data.email, id: data._id });
        localStorage.setItem('lms_token', data.token);
        successEl.textContent = 'Login successful! Redirecting...';
        successEl.style.display = 'block';
        setTimeout(() => window.location.href = 'dashboard.html', 1200);
        return;
      } else {
        errorEl.textContent = data.message || 'Login failed.';
        errorEl.style.display = 'block';
        return;
      }
    } catch (err) {
      // Backend not available — use localStorage fallback
    }

    // Fallback: Check localStorage
    const users = JSON.parse(localStorage.getItem('lms_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      saveUser({ name: user.name, email: user.email, id: user.id });
      successEl.textContent = 'Login successful! Redirecting...';
      successEl.style.display = 'block';
      setTimeout(() => window.location.href = 'dashboard.html', 1200);
    } else {
      errorEl.textContent = 'Invalid email or password.';
      errorEl.style.display = 'block';
    }
  });
}
