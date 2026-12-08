document.addEventListener('DOMContentLoaded', () => {
  const loggedInUser = JSON.parse(localStorage.getItem('portal_logged_in_user'));
  const userNameDisplay = document.getElementById('userNameDisplay');
  const logoutBtn = document.getElementById('logoutBtn');

  // Protect route: redirect to login if user isn't logged in
  if (!loggedInUser) {
    window.location.href = 'index.html';
    return;
  }

  // Display user's name
  userNameDisplay.textContent = loggedInUser.name || 'User';

  // Handle Logout
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('portal_logged_in_user');
    window.location.href = 'index.html';
  });
});