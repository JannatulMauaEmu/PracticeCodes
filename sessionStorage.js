localStorage.setItem('userId', 'u1');
localStorage.setItem('user', JSON.stringify({ name: 'Max', age: 30 }));

const storedUserId = localStorage.getItem('userId');
const storedUser = JSON.parse(localStorage.getItem('user'));

localStorage.removeItem('userId');
sessionStorage.setItem('tempToken', 'abc123');
const token = sessionStorage.getItem('tempToken');

sessionStorage.removeItem('tempToken');