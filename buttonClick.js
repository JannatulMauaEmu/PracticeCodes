const button = document.querySelector('button');
const list = document.querySelector('ul');

list.addEventListener('click', (event) => {
    event.preventDefault();

    button.click();
});