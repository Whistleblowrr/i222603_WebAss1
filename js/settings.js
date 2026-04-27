document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelector('main');
  if (!main) return;
  main.innerHTML = `
    <h2>Settings</h2>
    <form id="profile-form">
      <label>Name: <input name="name" /></label><br>
      <label>Email: <input name="email" /></label><br>
      <button type="submit">Save Profile</button>
    </form>
    <hr>
    <form id="pwd-form">
      <label>New Password: <input name="newpwd" type="password"/></label>
      <button type="submit">Change Password (mock)</button>
    </form>
    <hr>
    <label><input id="dark-toggle" type="checkbox"/> Dark mode</label>
  `;

  const profileForm = document.getElementById('profile-form');
  const pwdForm = document.getElementById('pwd-form');
  const dark = document.getElementById('dark-toggle');

  const profileKey = 'profile';
  const saved = readJSON(profileKey) || {};
  profileForm.name.value = saved.name || '';
  profileForm.email.value = saved.email || getLoggedIn() || '';
  dark.checked = !!readJSON('darkMode');
  applyDark(dark.checked);

  profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = profileForm.name.value;
    const email = profileForm.email.value;
    writeJSON(profileKey, { name, email });
    alert('Profile saved');
  });

  pwdForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Password change simulated (no backend)');
  });

  dark.addEventListener('change', () => {
    writeJSON('darkMode', dark.checked);
    applyDark(dark.checked);
  });

  function applyDark(on) {
    if (on) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }
});
console.log('settings.js loaded');
