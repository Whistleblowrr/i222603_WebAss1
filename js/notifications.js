document.addEventListener('DOMContentLoaded', () => {
  const list = document.createElement('div');
  const main = document.querySelector('main');
  if (!main) return;
  main.innerHTML = '<h2>Notifications</h2>';
  main.appendChild(list);

  function getNotifications() { return readJSON('notifications') || [
    { id:1, text:'New user registered', read:false },
    { id:2, text:'Order #123 placed', read:false }
  ]; }
  function persist(items) { writeJSON('notifications', items); }

  function render() {
    const items = getNotifications();
    list.innerHTML = '';
    items.forEach((n, i) => {
      const row = document.createElement('div');
      row.className = 'notification' + (n.read ? ' read' : '');
      row.innerHTML = `<span>${n.text}</span> <span class="muted">${n.read? 'Read':''}</span>
        <div class="actions">
          <button data-act="mark" data-idx="${i}">${n.read? 'Unread':'Mark read'}</button>
          <button data-act="del" data-idx="${i}">Delete</button>
        </div>`;
      list.appendChild(row);
    });
  }

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const act = btn.dataset.act;
    const idx = Number(btn.dataset.idx);
    const items = getNotifications();
    if (act === 'mark') {
      items[idx].read = !items[idx].read;
      persist(items);
      render();
    } else if (act === 'del') {
      if (!confirm('Delete notification?')) return;
      items.splice(idx,1);
      persist(items);
      render();
    }
  });

  render();
});
console.log('notifications.js loaded');
