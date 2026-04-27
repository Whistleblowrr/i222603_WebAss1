document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const email = String(formData.get('email') || '').trim().toLowerCase();
    const password = String(formData.get('password') || '');

    if (!email || !password) { alert('Please enter email and password'); return; }

    // debug helpers
    console.log('Attempt login', { email });
    console.log('Stored users:', getUsers());

    // Hardcoded quick-login (useful for testing)
    const HARD_EMAIL = 'test@example.com';
    const HARD_PWD = 'pass123';
    if (email === HARD_EMAIL && password === HARD_PWD) {
      setLoggedIn(email);
      window.location.href = '../html/dashboard.html';
      return;
    }

    const user = findUser(email);
    if (!user) { alert('Invalid email or password'); return; }
    if (user.password !== password) { alert('Invalid email or password'); return; }

    setLoggedIn(email);
    window.location.href = '../html/dashboard.html';
  });
});
