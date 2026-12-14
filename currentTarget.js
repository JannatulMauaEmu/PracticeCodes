const button = document.querySelector('button');
const list = document.querySelector('ul');

button.addEventListener('click', function (event) {
    console.log(event);
    console.log(this);
});

list.addEventListener('click', function (event) {
    console.log(this);
    console.log(event.target);
});