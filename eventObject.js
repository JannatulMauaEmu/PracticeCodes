const button = document.querySelector('button');

const buttonClickHandler = (event) => {
    console.log(event);
};

button.addEventListener('click', buttonClickHandler);