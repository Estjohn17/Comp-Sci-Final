console.log("I have begun my final project!");
let hunger = 50;
let happiness = 50;

const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");
const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");
const poopButton = document.getElementById("poopBtn");

function updateGameDisplay() {
    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
    poopButton.hidden = hunger > 1;
}

function updatePet() {
    updateGameDisplay();
}

function feedPet() {
    hunger = Math.max(0, hunger - 10);
    petFace.textContent = "(ᴖᴥᴖ)";
    petMessage.textContent = "Yum! My name is Ayden Roddy! Thank you for feeding me!";
    updateGameDisplay();
}

function playPet() {
    happiness = Math.min(100, happiness + 10);
    hunger = Math.min(100, hunger + 5);
    petFace.textContent = "(✧ω✧)";
    petMessage.textContent = "Yay! I love playing with you!";
    updateGameDisplay();
}

function lovePet() {
    happiness = Math.min(100, happiness + 10);
    petFace.textContent = "(♥ω♥)";
    petMessage.textContent = "Your pet is feeling loved!";
    updateGameDisplay();
}

function sleepPet() {
    happiness = Math.max(0, happiness - 5);
    hunger = Math.min(100, hunger + 5);
    petFace.textContent = "(-_-) zzZ";
    petMessage.textContent = "Good night! Sweet dreams!";
    updateGameDisplay();
}

function poopPet() {
    hunger = Math.max(0, hunger - 10);
    petFace.textContent = "(^_~)";
    petMessage.textContent = "My name is Ayden Roddy & I just Ayden Poopied!😉";
    updateGameDisplay();
}

function connectButtons() {
    document.getElementById("feedBtn").addEventListener("click", feedPet);
    document.getElementById("playBtn").addEventListener("click", playPet);
    document.getElementById("loveBtn").addEventListener("click", lovePet);
    document.getElementById("sleepBtn").addEventListener("click", sleepPet);
    poopButton.addEventListener("click", poopPet);
}

connectButtons();
updatePet();

