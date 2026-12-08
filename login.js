document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const loginEmail = document.getElementById('loginEmail');
  const loginPassword = document.getElementById('loginPassword');
  const toggleLoginPassword = document.getElementById('toggleLoginPassword');
  const toast = document.getElementById('toast');

  // Toggle Password Visibility
  toggleLoginPassword.addEventListener('click', () => {
    const isPassword = loginPassword.type === 'password';
    loginPassword.type = isPassword ? 'text' : 'password';
    toggleLoginPassword.style.color = isPassword ? '#2563eb' : '#64748b';
  });

  function showError(msg) {
    toast.textContent = msg;
    toast.classList.remove('hidden');
  }

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginEmail.value.trim();
    const password = loginPassword.value;

    if (!email || !password) {
      showError('Please fill in all fields.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('portal_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem('portal_logged_in_user', JSON.stringify(user));
      window.location.href = 'home.html';
    } else {
      showError('Invalid email or password.');
    }
  });
});