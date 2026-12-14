const buttons = document.querySelectorAll('button');

const buttonClickHandler = (event) => {
    console.log(event);
};

buttons.forEach((btn) => {
    btn.addEventListener('mouseenter', buttonClickHandler);
});