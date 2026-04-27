document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('users-container');
  const tableBody = document.querySelector('#users-table tbody');
  const addBtn = document.getElementById('add-user');
  const search = document.getElementById('user-search');

  function render(filter = '') {
    const users = getUsers();
    const q = String(filter).toLowerCase();
    tableBody.innerHTML = '';
    users.filter(u => !q || (u.name||'').toLowerCase().includes(q) || (u.email||'').toLowerCase().includes(q))
      .forEach((u, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${u.name||''}</td>
          <td>${u.email||''}</td>
          <td>${u.role||'user'}</td>
          <td>${u.status||'active'}</td>
          <td>
            <button data-act="edit" data-idx="${idx}">Edit</button>
            <button data-act="del" data-idx="${idx}">Delete</button>
          </td>`;
        tableBody.appendChild(tr);
      });
  }

  function persist(users) { writeJSON(STORAGE_KEYS.USERS, users); }

  tableBody.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const act = btn.dataset.act;
    const idx = Number(btn.dataset.idx);
    const users = getUsers();
    const user = users[idx];
    if (act === 'edit') {
      const name = prompt('Name', user.name) || user.name;
      const role = prompt('Role', user.role||'user') || user.role;
      const status = prompt('Status', user.status||'active') || user.status;
      users[idx] = { ...user, name, role, status };
      persist(users);
      render(search.value);
    } else if (act === 'del') {
      if (!confirm('Delete user?')) return;
      users.splice(idx,1);
      persist(users);
      render(search.value);
    }
  });

  addBtn.addEventListener('click', () => {
    const name = prompt('Name');
    const email = (prompt('Email')||'').toLowerCase();
    if (!name || !email) { alert('Name and email required'); return; }
    if (findUser(email)) { alert('User already exists'); return; }
    const role = prompt('Role (admin/user)', 'user') || 'user';
    const status = prompt('Status (active/inactive)', 'active') || 'active';
    const users = getUsers();
    users.push({ name, email, role, status });
    persist(users);
    render(search.value);
  });

  search.addEventListener('input', () => render(search.value));

  // initial render
  render();
});
