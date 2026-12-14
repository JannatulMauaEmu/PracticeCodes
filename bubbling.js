const button = document.querySelector('button');
const div = document.querySelector('div');

div.addEventListener('click', (event) => {
    console.log('XLICKED DIV');
    console.log(event);
},true
);

button.addEventListener('click', (event) => {
    console.log('CLICKED BUTTON');
    console.log(event);
});