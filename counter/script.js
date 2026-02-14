const buttonElement = document.getElementById('increment-btn');
const saveButtonElement = document.getElementById('save-btn');
const saveEl = document.getElementById('save-el');
let counter = document.getElementById('count-el');

function increment() {
    counter.textContent = parseInt(counter.textContent) + 1;
}

function save() {
    let savedCount = saveEl.textContent;
    savedCount += " " +counter.textContent + " - ";
    console.log(savedCount + " " +counter.textContent + " - ");
    saveEl.textContent = savedCount;
    counter.textContent = 0;
}
buttonElement.addEventListener('click', increment);
saveButtonElement.addEventListener('click', save);