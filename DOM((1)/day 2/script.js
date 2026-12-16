// const body = document.body;

// console.log(body);

// const main = document.querySelector('main');

// console.log(main.childNodes);
// console.log(main.children);

const button = document.querySelector('button');

const bulb = document.querySelector('.bulb');

button.addEventListener('click', () => {
    bulb.style.backgroundColor= "yellow";
    button.innerText = "Turn Off";
}   )