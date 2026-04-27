document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const email = String(formData.get('email') || '').trim().toLowerCase();
    const password = String(formData.get('password') || '');
    const confirm = String(formData.get('confirm') || '');

    if (!email || !password || !confirm) { alert('Please fill all fields'); return; }
    if (password !== confirm) { alert('Passwords do not match'); return; }
    if (findUser(email)) { alert('User already exists'); return; }

    saveUser({ email, password });
    setLoggedIn(email);
    alert('Account created. Redirecting to dashboard...');
    window.location.href = '../html/dashboard.html';
  });
});
