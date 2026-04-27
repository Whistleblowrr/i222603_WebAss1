// Inject a reusable sidebar and wrap existing main into a content area
document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelector('main');
  if (!main) return;

  // create shell
  const shell = document.createElement('div');
  shell.className = 'app-shell';

  const aside = document.createElement('aside');
  aside.className = 'sidebar';
  aside.innerHTML = `
    <div class="brand">Admin</div>
    <nav>
      <a href="../html/index.html">Home</a>
      <a href="../html/dashboard.html">Dashboard</a>
      <a href="../html/users.html">Users</a>
      <a href="../html/products.html">Products</a>
      <a href="../html/analytics.html">Analytics</a>
      <a href="../html/notifications.html">Notifications</a>
      <a href="../html/settings.html">Settings</a>
    </nav>
  `;

  const content = document.createElement('div');
  content.className = 'content';

  // move existing header/main into content
  const header = document.querySelector('header');
  if (header) content.appendChild(header);
  content.appendChild(main);

  shell.appendChild(aside);
  shell.appendChild(content);

  // replace body children with shell (keep other scripts)
  document.body.insertBefore(shell, document.body.firstChild);

  // mobile toggle
  const brand = aside.querySelector('.brand');
  brand.addEventListener('click', () => {
    aside.classList.toggle('open');
  });
});
