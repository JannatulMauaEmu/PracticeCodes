button.addEventListener('click', () =>{
    console.log('Clicked!');
} );

setTimeout(() => {
    button.removeEventListener('click', () => {
        console.log('Clicked!');
    });
}, 2000);