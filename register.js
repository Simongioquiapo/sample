document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  const regName = document.getElementById('regName');
  const regEmail = document.getElementById('regEmail');
  const regPassword = document.getElementById('regPassword');
  const regConfirmPassword = document.getElementById('regConfirmPassword');
  const toggleRegPassword = document.getElementById('toggleRegPassword');
  const toggleRegConfirmPassword = document.getElementById('toggleRegConfirmPassword');
  const toast = document.getElementById('toast');

  // Toggle Password Visibility helper
  function setupPasswordToggle(toggleBtn, input) {
    toggleBtn.addEventListener('click', () => {
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      
      const eyeOpen = toggleBtn.querySelector('.eye-open');
      const eyeClosed = toggleBtn.querySelector('.eye-closed');
      
      if (isPassword) {
        eyeOpen.style.display = 'none';
        eyeClosed.style.display = 'block';
        toggleBtn.classList.add('active');
      } else {
        eyeOpen.style.display = 'block';
        eyeClosed.style.display = 'none';
        toggleBtn.classList.remove('active');
      }
    });
  }

  setupPasswordToggle(toggleRegPassword, regPassword);
  setupPasswordToggle(toggleRegConfirmPassword, regConfirmPassword);

  function showToast(msg, type = 'error') {
    toast.textContent = msg;
    toast.className = `toast ${type}`;
    toast.classList.remove('hidden');
  }

  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = regName.value.trim();
    const email = regEmail.value.trim();
    const password = regPassword.value;
    const confirmPassword = regConfirmPassword.value;

    if (!name || !email || !password || !confirmPassword) {
      showToast('Please fill in all fields.', 'error');
      return;
    }

    if (password !== confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }

    const users = JSON.parse(localStorage.getItem('portal_users') || '[]');
    if (users.some(u => u.email === email)) {
      showToast('Email address is already registered.', 'error');
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem('portal_users', JSON.stringify(users));

    showToast('Registration successful! Redirecting to login...', 'success');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1500);
  });
});