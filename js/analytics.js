console.log('analytics.js loaded');

document.addEventListener('DOMContentLoaded', () => {
	const main = document.querySelector('main');
	if (!main) return;

	// create containers for charts
	const barWrap = document.createElement('div');
	const pieWrap = document.createElement('div');
	barWrap.style.maxWidth = pieWrap.style.maxWidth = '600px';
	barWrap.style.marginBottom = pieWrap.style.marginBottom = '24px';

	const barCanvas = document.createElement('canvas');
	const pieCanvas = document.createElement('canvas');
	barWrap.appendChild(barCanvas);
	pieWrap.appendChild(pieCanvas);
	main.appendChild(barWrap);
	main.appendChild(pieWrap);

	if (typeof Chart === 'undefined') {
		console.warn('Chart.js not available');
		return;
	}

	// Mock data
	const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
	const sales = [1200, 1500, 900, 1800, 2000, 1700];
	const orders = [12, 15, 9, 18, 20, 17];

	// Bar chart (revenue)
	new Chart(barCanvas.getContext('2d'), {
		type: 'bar',
		data: {
			labels,
			datasets: [{
				label: 'Revenue',
				data: sales,
				backgroundColor: 'rgba(11,95,255,0.8)'
			}]
		}
	});

	// Pie chart (orders by source mock)
	new Chart(pieCanvas.getContext('2d'), {
		type: 'pie',
		data: {
			labels: ['Online', 'In-store', 'Phone'],
			datasets: [{
				data: [55, 30, 15],
				backgroundColor: ['#0b5fff', '#00b894', '#fdcb6e']
			}]
		}
	});
});
