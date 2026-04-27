document.addEventListener('DOMContentLoaded', () => {
  // render summary cards on dashboard
  const main = document.querySelector('main');
  if (!main) return;

  const cardsWrap = document.createElement('div');
  cardsWrap.className = 'cards';

  function makeCard(title, value) {
    const c = document.createElement('div'); c.className='card';
    c.innerHTML = `<h3>${title}</h3><p>${value}</p>`;
    return c;
  }

  const users = getUsers();
  const products = readJSON('products') || [];
  const orders = readJSON('orders') || [];

  const totalUsers = users.length;
  const totalOrders = orders.length;
  const revenue = products.reduce((s,p)=> s + ((Number(p.price)||0) * (Number(p.qty)||0)), 0);

  cardsWrap.appendChild(makeCard('Total users', totalUsers));
  cardsWrap.appendChild(makeCard('Total orders', totalOrders));
  cardsWrap.appendChild(makeCard('Revenue', '$' + revenue.toFixed(2)));

  // place cards at top of main (after any header inside main)
  const first = main.querySelector('h2');
  if (first) first.insertAdjacentElement('afterend', cardsWrap);
  else main.prepend(cardsWrap);
});
