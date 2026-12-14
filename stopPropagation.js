button.addEventListener('click', (event) => {
    event.stopPropagation();
    console.log('CLICKED BUTTON');
    console.log(event);
});