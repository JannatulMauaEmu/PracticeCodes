const list = document.querySelector('ul');

list.addEventListener('click', (event) => {
    event.target.classList.toggle('highlight');
});