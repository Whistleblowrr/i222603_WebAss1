// General app JS - helpers for localStorage and auth
const STORAGE_KEYS = {
	USERS: 'users',
	LOGGED_IN: 'loggedIn'
};

function readJSON(key) {
	try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
}

function writeJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

function getUsers() {
	const u = readJSON(STORAGE_KEYS.USERS);
	return Array.isArray(u) ? u : [];
}

function saveUser(user) {
	const users = getUsers();
	users.push(user);
	writeJSON(STORAGE_KEYS.USERS, users);
}

function findUser(email) {
	const needle = String(email || '').toLowerCase();
	return getUsers().find(u => String(u.email || '').toLowerCase() === needle);
}

function setLoggedIn(email) {
	localStorage.setItem(STORAGE_KEYS.LOGGED_IN, String(email).toLowerCase());
}

function getLoggedIn() {
	return localStorage.getItem(STORAGE_KEYS.LOGGED_IN);
}

function clearLoggedIn() {
	localStorage.removeItem(STORAGE_KEYS.LOGGED_IN);
}

function isLoggedIn() {
	return !!getLoggedIn();
}

function requireAuth(redirectTo = '../html/login.html') {
	if (!isLoggedIn()) {
		window.location.href = redirectTo;
	}
}

function logout(redirectTo = '../html/login.html') {
	clearLoggedIn();
	window.location.href = redirectTo;
}

console.log('app.js loaded');

function seedTestAccount() {
	try {
		const users = getUsers();
		const exists = users.some(u => String(u.email).toLowerCase() === 'test@example.com');
		if (!exists) {
			users.push({ email: 'test@example.com', password: 'pass123', name: 'Test User' });
			writeJSON(STORAGE_KEYS.USERS, users);
			console.log('Seeded test account: test@example.com / pass123');
		}
	} catch (e) {
		console.warn('Seeding test account failed', e);
	}
}

seedTestAccount();
