const form = document.querySelector('form');
const list = document.querySelector('ul');

list.addEventListener('click', (event) => {
    event.preventDefault();

    form.submit();
});