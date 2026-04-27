console.log('products.js loaded');

document.addEventListener('DOMContentLoaded', () => {
	const tbody = document.querySelector('#products-table tbody');
	const addBtn = document.getElementById('add-product');
	const search = document.getElementById('product-search');
	const filter = document.getElementById('product-filter');

	function getProducts() { return readJSON('products') || []; }
	function persist(products) { writeJSON('products', products); }

	function render() {
		const q = (search?.value||'').toLowerCase();
		const f = (filter?.value||'');
		tbody.innerHTML = '';
		getProducts().filter(p => {
			if (q && !((p.name||'').toLowerCase().includes(q) || String(p.price).includes(q))) return false;
			if (f) {
				if (f === 'available' && (p.qty||0) <= 0) return false;
				if (f === 'out' && (p.qty||0) > 0) return false;
			}
			return true;
		}).forEach((p, idx) => {
			const tr = document.createElement('tr');
			tr.innerHTML = `
				<td>${p.name}</td>
				<td>${p.price}</td>
				<td>${p.qty}</td>
				<td>${(p.qty||0)>0? 'available':'out'}</td>
				<td>
					<button data-act="edit" data-idx="${idx}">Edit</button>
					<button data-act="del" data-idx="${idx}">Delete</button>
				</td>`;
			tbody.appendChild(tr);
		});
	}

	tbody.addEventListener('click', (e) => {
		const btn = e.target.closest('button');
		if (!btn) return;
		const act = btn.dataset.act;
		const idx = Number(btn.dataset.idx);
		const products = getProducts();
		const prod = products[idx];
		if (act === 'edit') {
			const name = prompt('Name', prod.name) || prod.name;
			const price = Number(prompt('Price', prod.price) || prod.price);
			const qty = Number(prompt('Quantity', prod.qty) || prod.qty);
			products[idx] = { ...prod, name, price, qty };
			persist(products);
			render();
		} else if (act === 'del') {
			if (!confirm('Delete product?')) return;
			products.splice(idx,1);
			persist(products);
			render();
		}
	});

	addBtn.addEventListener('click', () => {
		const name = prompt('Product name');
		if (!name) return;
		const price = Number(prompt('Price', '0')||0);
		const qty = Number(prompt('Quantity', '0')||0);
		const products = getProducts();
		products.push({ name, price, qty });
		persist(products);
		render();
	});

	search?.addEventListener('input', render);
	filter?.addEventListener('change', render);

	render();
});
